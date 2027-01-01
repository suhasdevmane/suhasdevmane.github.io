---
title: Architecture
description: "The services, the request pipeline and the stores, and how they connect."
layout: post
category: docs
permalink: /docs/architecture/
date: 2026-07-08
mermaid: true
---

This page describes how OntoSage is put together: the services Docker Compose starts, the
LangGraph state machine that handles each question, the shared state the nodes pass along, the
stores and what each one holds, and how language models are chosen. It is written for developers
and operators who need to find their way around the code. For how a question is classified and
which lane answers it, read [How OntoSage answers]({{ '/docs/how-it-answers/' | relative_url }})
and [Answer lanes]({{ '/docs/answer-lanes/' | relative_url }}).

## Services and ports

One building is active at a time. Its compose file starts the services below; every published
port is bound to `127.0.0.1`, so nothing is reachable from another machine unless you put a
reverse proxy in front of it. Container names are the ones the compose file sets.

| Service (container) | Host port | Role |
|---|---|---|
| `orchestrator` (`ontosage-orchestrator`) | 8000 | FastAPI app and the LangGraph workflow. Every question and every admin call goes through it. |
| `open-webui` (`open-webui`) | 3000 | The chat interface. Talks to the orchestrator's OpenAI-compatible `/v1/chat/completions`. |
| `config-panel` (`ontosage-config-panel`) | 3001 | The admin console: static HTML and JavaScript served by nginx, which proxies `/api`, `/auth` and `/health` to the orchestrator. See [Admin console]({{ '/docs/admin-console/' | relative_url }}). |
| `graphdb` (`graphdb`) | 7200, 7300 (gRPC) | Ontotext GraphDB 10.7, the RDF store for the building graph. |
| `graphdb-rag-service` (`rag-service-graphdb`) | 8001 | Retrieval over GraphDB's similarity index, used by the SPARQL agent as context and as a fallback. |
| `code-executor` (`code-executor`) | 8002 | Runs model-written Python for analytics and charts. Isolated; see below. |
| `qdrant` (`qdrant-vector-db`) | 6333, 6334 | Vector store for documents, floor-plan spaces and per-user memory. |
| `redis` (`redis-memory-store`) | 6379 | Conversation state, sessions and caches. |
| `postgres-user-data` (`postgres-user-data`) | 5433 | Users, roles, turn memory, reports and audit logs. |
| `mongo` (`mongo-chat-history`) | 27017 | Provisioned as a chat-history store. The orchestrator does not read or write it. |
| `file-server` (`file-server-artifacts`) | 8080 | nginx serving charts, exports and floor-plan images that answers link to. |
| `data-publisher` (`data-publisher`) | none | Development generator that writes current readings into the sensor tables so "right now" questions have fresh rows. Disable it when a building is connected to its real database. |
| `adminer` (`ontosage-adminer`) | 8093 | Database browser for operators. |
| `demo-mysql` | 3399 | Only with `--profile demo`: a small MySQL used by the console's demo connection. |
| `prometheus`, `grafana` | 9090, 3002 | Only with `--profile monitoring`. |
| `mcp-server` (`ontosage-mcp-server`) | 8003 | Only with `--profile mcp`. A Model Context Protocol proxy; see the [technical reference]({{ '/docs/ontosage/' | relative_url }}#mcp-server). |

Two things run outside Compose:

- **MySQL** holds the sensor readings and runs on the host at port 3306. The orchestrator reaches
  it as `host.docker.internal` (`MYSQL_HOST`). The compose file keeps a commented-out MySQL
  service if you prefer a container.
- **Ollama**, when `MODEL_PROVIDER=local`, runs on the host at port 11434
  (`OLLAMA_BASE_URL`).

`docker-compose.timeseries-backends.yml` is an optional overlay that adds TimescaleDB and
Cassandra; see [Data sources and adapters]({{ '/docs/data-sources/' | relative_url }}).

```mermaid
%% caption: The services of one running building. Docker compose starts the ways in, the orchestrator, the stores and the helpers; MySQL and a local model run on the host.
flowchart TB
    browser(["Browser or API client"]):::user

    subgraph clients["Ways in"]
        direction TB
        owui["Open WebUI :3000<br/>/v1/chat/completions"]
        panel["Admin console :3001<br/>/api, /auth"]
        mcp["MCP server :8003<br/>/chat, optional"]:::ext
    end

    orch["Orchestrator :8000<br/>FastAPI + LangGraph"]

    subgraph stores["Stores, started by compose"]
        direction TB
        graphdb[("GraphDB :7200<br/>building graph")]:::store
        redis[("Redis :6379<br/>state, caches")]:::store
        pg[("PostgreSQL :5433<br/>users, turns")]:::store
        qdrant[("Qdrant :6333<br/>documents, plans")]:::store
    end

    subgraph helpers["Helpers, started by compose"]
        direction TB
        rag["rag-service :8001<br/>search over GraphDB"]
        exec["code-executor :8002<br/>sandboxed"]:::check
        fs["file-server :8080<br/>charts, exports, plans"]
        pub["data-publisher<br/>dev readings"]:::ext
    end

    subgraph host["On the host"]
        direction TB
        mysql[("MySQL :3306<br/>and other registered stores")]:::store
        llm["LLM provider<br/>local, hosted, cloud or openai"]:::llm
    end

    browser --> clients
    clients --> orch
    orch --> stores
    orch --> helpers
    orch --> host
    stores ~~~ helpers ~~~ host

    classDef store fill:#ecfdf5,stroke:#059669
    classDef llm fill:#f5f3ff,stroke:#7c3aed
    classDef check fill:#fffbeb,stroke:#d97706
    classDef user fill:#f1f5f9,stroke:#475569
    classDef ext fill:#ffffff,stroke:#94a3b8,stroke-dasharray:5 4
```
<p class="os-legend"><span class="k-user"><i></i>person</span><span class="k-node"><i></i>service</span><span class="k-store"><i></i>store</span><span class="k-llm"><i></i>language model</span><span class="k-check"><i></i>sandboxed</span><span class="k-ext"><i></i>optional</span></p>

### The code-executor sandbox

The analytics and chart paths ask a model to write Python, so the service that runs it is
treated as hostile:

- it sits only on `executor-internal`, a Docker network declared `internal: true`, so it has no
  route to the host's MySQL or to the internet; the orchestrator joins both networks to reach it;
- its environment blanks every credential that `.env` would otherwise supply;
- the root filesystem is read-only (`/tmp` is a tmpfs), all Linux capabilities are dropped,
  `no-new-privileges` is set, and it is limited to 2 GB of memory and 2 CPUs;
- each run is a separate process killed after `CODE_EXECUTOR_TIMEOUT` seconds (default 30);
- imports are allow-listed (pandas, numpy, matplotlib, seaborn, plotly and a few standard
  modules) and `os`, `sys`, `subprocess`, `socket`, `open`, `eval` and similar are refused.

The in-process checks are a second line of defence. The container settings are the boundary.

```mermaid
%% caption: The code-executor sits only on a network declared internal, so model-written code can reach the shared outputs folder and nothing else.
flowchart LR
    subgraph othernet["Other network"]
        direction TB
        mysql[("MySQL on the host")]:::store
        net(["Internet"]):::ext
    end
    orch["Orchestrator<br/>joins both networks"]
    subgraph internal["executor-internal"]
        direction TB
        exec["code-executor<br/>read-only root, no capabilities,<br/>2 GB, 2 CPUs, 30 s per run,<br/>no credentials in its environment"]:::check
    end
    out[("outputs/<br/>charts and data files")]:::store

    orch --> mysql
    orch -->|"code + data"| exec
    exec -->|"chart, table"| out
    exec -. "no route" .-x mysql
    exec -. "no route" .-x net

    classDef store fill:#ecfdf5,stroke:#059669
    classDef check fill:#fffbeb,stroke:#d97706
    classDef ext fill:#ffffff,stroke:#94a3b8,stroke-dasharray:5 4
```

## The request pipeline

`orchestrator/workflow/` is a LangGraph state machine split across three modules:

| Module | Holds |
|---|---|
| `_graph.py` | `WorkflowGraphMixin._build_graph`: registers nodes and edges and compiles the graph. |
| `_orchestrator.py` | `WorkflowOrchestrator`: every node method and `_route_from_dialogue`, the router that runs after the dialogue node. |
| `_routing.py` | `WorkflowRoutingMixin`: the routes after the data stages (`_route_from_data_node`, `_route_from_sql`, `_route_from_analytics_node`, `_route_from_report`). |

Every turn enters at `dialogue` and leaves through `response`. In between:

1. **dialogue** rewrites a follow-up into a self-contained question (co-reference rewrite,
   `COREFERENCE_REWRITE_ENABLED`, default on), resolves lay terms to Brick classes through the
   HBCO concept resolver, asks the model for an intent and entities, and then applies the
   deterministic rules in `orchestrator/services/routing_contract.py`. The referent gate runs
   once here: a room, floor or item the graph does not hold is refused before any lane runs.
2. **`_route_from_dialogue`** picks the next node. Most decisions come from the intent
   registry: a `data` intent goes to `sparql`, a `standalone` intent to its own node, a `meta`
   intent to `response`. A few overrides depend on the question or the session (an inventory
   count, a clarification the previous turn is waiting on, a data source that is switched off),
   and each decision is recorded in
   `intermediate_results["route_decision"]`.
3. **Data lanes** run `sparql` (find the sensors and their timeseries references in GraphDB),
   then `sql` (fetch or aggregate the readings through the adapter registry), then optionally
   `analytics` (statistics, forecasts) and `visualization` (a chart). The `sql` node can also
   hand off to `anomaly` or `report`.
4. **Standalone lanes** (capability, floor plan, spatial, events, registers, observability,
   control, report intake and others) answer on their own and go straight to `response`.
5. **response** composes the reply, runs the answer checks and attaches sources.

```mermaid
%% caption: The LangGraph state machine. Every turn enters at dialogue and leaves through response; data intents run the graph-then-readings pipeline, standalone intents run one node.
flowchart TD
    start(["Question"]):::user --> dialogue["dialogue<br/>rewrite, concepts, intent,<br/>routing contract, referent gate"]:::llm
    dialogue --> route{"_route_from_dialogue"}
    route -->|"data intent"| sparql["sparql<br/>sensors and timeseries refs"]
    sparql --> sql["sql<br/>readings via adapters"]
    sql --> analytics["analytics<br/>statistics, forecasts"]
    analytics --> viz["visualization<br/>chart"]
    sql -.-> anomaly["anomaly"]
    sql -.-> report["report"]
    route -->|"standalone intent"| lanes["capability, floor_plan, spatial,<br/>events, registers, observability,<br/>control, report intake, ..."]
    route -->|"meta intent"| response
    sql --> response
    analytics --> response
    viz --> response
    anomaly --> response
    report --> response
    lanes --> response
    response["response<br/>compose, check, cite"]:::check --> done(["Reply"]):::answer

    classDef user fill:#f1f5f9,stroke:#475569
    classDef llm fill:#f5f3ff,stroke:#7c3aed
    classDef check fill:#fffbeb,stroke:#d97706
    classDef answer fill:#e0f2fe,stroke:#0284c7
```

The current routing-rule counts are printed from the module rather than written down, because
any written number goes stale:

```bash
python -c "from orchestrator.services import routing_contract as r; print(len(r.PARSE_STAGE_RULES), len(r.POST_STAGE_RULES), len(r.CONCEPT_STAGE_RULES))"
```

### Nodes are registered from the intent file

`orchestrator/intents/intent_definitions.yaml` lists every intent with a `pipeline_group`
(`data`, `standalone` or `meta`) and, where it has its own node, a `node_method` and optionally a
`route_target`. `_build_graph` registers a node for every intent that declares a `node_method`,
wires its edge to `response`, and adds it to the router's target map. A building can add intents
in its own `intents.yaml`; an intent with no `node_method` falls through to `response`.

The shared stages (`dialogue`, `sparql`, `sql`, `analytics`, `response`) and the downstream-only
nodes (`report`, `anomaly`, `document`, `locked_capability`) are registered by hand because they
are not one-to-one with an intent. Every node except `dialogue` and `response` is wrapped by
`_safe_node`, which records a failure in the state and lets the turn continue.

Adding an intent therefore takes three steps: the YAML entry, the node method on
`WorkflowOrchestrator`, and collecting the node's result in `_response_node` so the reader sees
it. `tests/test_intent_graph_autowire.py` checks the first two.

### A data question, end to end

The diagram follows *"What was the average CO2 on floor 3 yesterday?"* asked in Open WebUI.

```mermaid
%% caption: "What was the average CO2 on floor 3 yesterday?" from Open WebUI to the streamed reply.
sequenceDiagram
    autonumber
    participant U as Open WebUI
    participant M as main.py
    participant D as dialogue
    participant S as sparql
    participant Q as sql
    participant R as response
    U->>M: POST /v1/chat/<br/>completions
    Note over M: user and role,<br/>conversation,<br/>pipeline gate
    M->>D: state
    Note over D: rewrite, intent,<br/>routing rules,<br/>referent check
    D->>S: data intent
    Note over S: GraphDB: CO2<br/>sensors on floor 3,<br/>their UUIDs
    S->>Q: sparql_result
    Note over Q: adapter: one<br/>GROUP BY over<br/>yesterday (UTC)
    Q->>R: sql_result
    Note over R: compose, bind<br/>figures, check,<br/>cite sources
    R-->>M: answer
    Note over M: save turn<br/>(Redis, Postgres)
    M-->>U: streamed reply
```

The `pipeline_gate` (`orchestrator/services/pipeline_gate.py`) lets one turn run at a time with
the local model, or up to `HOSTED_PIPELINE_CONCURRENCY` turns (default 4) with the hosted
provider. Other requests wait and the wait is logged.

## The shared state bus

All nodes read and write one `ConversationState` (`shared/models.py`). Its fields include
`messages`, `current_intent` (the routing field), `persona` and `personas`, `building_id`
(defaults to the active building) and `analytics_required`. Results pass between nodes in
`intermediate_results`, a dictionary. `state.pipeline_ctx` gives a typed, read-only view of the
known keys (`shared/pipeline_context.py`).

A node writes only its own keys. The reserved keys and their writers:

| Key | Written by |
|---|---|
| `intent`, `entities`, `time_range` | dialogue node |
| `concepts` | dialogue node (concept resolver) |
| `route_decision` | `_route_from_dialogue` |
| `sparql_result` | sparql node |
| `sql_result`, `sensor_metadata` | sql node (`sensor_metadata` is keyed by timeseries UUID) |
| `aggregate_result` | sql node, when the store computed the answer (aggregate lane) |
| `recipe_hints` | analytics node |
| `analytics_result`, `forecast_result` | analytics node |
| `viz_result` | visualization node (chart image, its URL and the chart type) |
| `spatial_result` | spatial_query node |
| `floor_plan_result` | floor_plan node |
| `capability_result` | capability agent |
| `control_result` | control node |
| `export_result` | export node |
| `planner_result` | planner node |
| `session_summary` | `main._inject_session_summary`, before the graph runs; cleared by the response node |
| `error` | `_safe_node`, when a node raises |

There is no `uuids` bus key: the UUIDs a turn used are derived from the results by
`evidence.assemble.contributing_uuids`. `tests/test_reserved_keys_have_writers.py` parses the
source and fails when a key documented as reserved in `.claude/rules/agent-patterns.md` has no
assignment anywhere in `orchestrator/`. Before relying on a key, grep for its writer.

## Storage

| Store | Holds |
|---|---|
| **GraphDB** | The active building's graph. The startup loader (`services/ttl_uploader.py`) puts each `input/*.ttl` in its own named graph (`urn:ontosage:ttl:...`) and skips unchanged files by SHA. The shared vocabularies in `ontology/` (the OntoSage schema, HBCO concepts and mappings, measurand kinds) load the same way. The similarity index the rag-service reads lives here too. |
| **MySQL** | Sensor readings keyed by timeseries UUID: the wide `sensor_data` table (one column per sensor) and narrow `(uuid, datetime, value)` tables, one per modality, plus an events table for bookings, work orders and alarms. All timestamps are UTC. Other databases can be registered; see [Data sources and adapters]({{ '/docs/data-sources/' | relative_url }}). |
| **PostgreSQL** | `users` (Argon2id hashes and roles), `conversations`, `messages`, `turn_memory` (per-turn summaries and carried-forward results), `user_reports`, `maintenance_tickets`, `control_log`, `actuation_log` and `admin_audit_log`. |
| **Redis** | `conversation:*` (recent turns, bounded by `CONVERSATION_MAX_MESSAGES`, default 400, no time expiry by default), `session:*` and `user_sessions:*` (login sessions), `resp_cache:*` (answers, `RESPONSE_CACHE_TTL`, 3600 s in the compose file), `cache:sparql*`, `cache:intent:*`, `cqir_compile:*` and `cache:embed:*` (24 h), `job:*` (background jobs), `ratelimit:*`, and the rules engine's `rules:breach_start:*` and `rules:fired:*`. |
| **Qdrant** | `documents_<building>` (chunks of the building's documents), `floor_plans` (one point per floor-plan space) and `user_memory` (per-user agent memory). Collections are sized from the active embedding model. At boot, a collection of the wrong width that can be rebuilt from files (documents, floor plans) is dropped and rebuilt; `user_memory` has no other copy, so a mismatch there is only reported. |
| **MongoDB** | Started by Compose for chat transcripts; no OntoSage code reads or writes it. Open WebUI keeps its own chats in `volumes/<building>/open-webui`. |
| **Files** | `outputs/` (charts, exports, analytics scratch data) is shared by the orchestrator, the code-executor and the file-server. `volumes/<building>/` holds each store's data plus floor-plan manifests and renders. |

After changing code or data, flush the four caches that can replay an old answer or an old
routing decision:

```bash
for p in "resp_cache:*" "cache:sparql*" "cache:intent:*" "cqir_compile:*"; do
  docker exec redis-memory-store sh -c "redis-cli --scan --pattern '$p' | xargs -r redis-cli DEL"
done
```

## Language models and embeddings

`shared/config.py` (`Settings`) is the single source of configuration, and every model call goes
through `orchestrator/llm_manager.py`. Two settings are independent of each other:

| Setting | Values | Notes |
|---|---|---|
| `MODEL_PROVIDER` | `hosted`, `local` | `hosted` is any service that speaks the OpenAI protocol: a server of your own or a company's (`HOSTED_LLM_BASE_URL`, `HOSTED_LLM_MODEL`). `local` is Ollama by its own protocol (`OLLAMA_BASE_URL`, `OLLAMA_MODEL`, default `gpt-oss:20b`). `openai` and `cloud` are older values that still work. |
| `EMBEDDING_PROVIDER` | `local`, `openai` | `local` uses `BAAI/bge-large-en-v1.5` (1024 dimensions) inside the image; `openai` uses `text-embedding-3-small` (1536). |

The console's **AI & Models** page writes the first of these ([how]({{ '/docs/language-models/' | relative_url }})). Around the model in use:

| Part | File | What it does |
|---|---|---|
| Saved models | `services/saved_models.py`, `admin_models.py` | The models an owner has set up, kept in `.env` as `SAVED_MODEL_<n>_*` |
| Stand-in | `llm_manager.py` | A second model that answers while the chosen one is gone, keeps failing or has no credit |
| Dialect | `services/model_dialect.py` | Settings a service refuses are learnt from its refusal and left out from then on |
| Check | `services/model_check.py` | Tries a model with a question that has to be looked up |
| Services | `config/model_services.yaml` | Address, key and protocol of each service |

Changing the chat model needs no re-indexing. Changing the embedding provider changes the vector
width; the boot check drops and rebuilds the document and floor-plan collections and reports
`user_memory`, which it will not delete. After editing
`.env`, use `docker compose up -d`, not `restart`: a restart keeps the old environment. Provider
settings in detail are on the [Configuration]({{ '/docs/configuration/' | relative_url }}) page.

## Access control

Data and admin endpoints are protected by `require_permission()` in `orchestrator/main.py`,
which resolves a session token (cookie or `Authorization` header) to one of six roles (`admin`,
`facility_manager`, `analyst`, `operator`, `occupant`, `readonly`) and checks the permission the
endpoint names. A few read-only routes are public, such as the health checks and `/static`; the
security page lists them. The OpenAI-compatible endpoint used by Open WebUI accepts only the
`PIPELINE_API_KEY`. With `TRUST_FORWARDED_USER=true` it takes the person from the e-mail header
Open WebUI forwards and uses that account's role; a person with no OntoSage account is treated as
`readonly`. With the flag off (the code default) every chat request runs as one shared `readonly`
identity. Personas change how a question is classified and how the answer is
framed, never what a user may see. Details: [Security and RBAC]({{ '/docs/security-rbac/' | relative_url }}).

## Where to go next

- [Technical reference]({{ '/docs/ontosage/' | relative_url }}): source layout, services,
  per-building inputs, floor plans, rules, actuation, MCP and developer scripts.
- [Data sources and adapters]({{ '/docs/data-sources/' | relative_url }}): how readings reach
  answers.
- [Analytics, forecasting and charts]({{ '/docs/analytics-forecasting/' | relative_url }}).
