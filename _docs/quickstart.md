---
title: Quick Start
description: "From a fresh clone to a first answer: activate a building, fill in .env, start the stack and ask."
layout: post
category: docs
permalink: /docs/quickstart/
date: 2026-07-02
---

There are two ways to start.

| You want to | Go to | Needs |
|---|---|---|
| Set up **your own building** | [Set up a new building]({{ '/docs/new-building/' | relative_url }}): four commands, then everything in the browser | Docker, a language model |
| Look around a **building that is ready** | This page: `bldg1`, one of the three buildings in the repository | Docker, a language model, and MySQL 8 on the same computer |

This page takes a fresh clone to a first answer with `bldg1`.

```mermaid
%% caption: The steps on this page. Steps 1 to 3 are one-off; after them, docker compose up -d starts everything.
flowchart LR
    P0["0 · Prerequisites<br/>Docker, MySQL,<br/>a model"] --> P1["1 · Activate<br/>bldg1 → input/"]
    P1 --> P2["2 · Look at<br/>.env"]:::check
    P2 --> P3[("3 · Prepare<br/>MySQL")]:::store
    P3 --> P4["4 · docker compose<br/>up -d"]
    P4 --> P5(["5 · Ask<br/>:3000 chat"]):::answer

    classDef check fill:#fffbeb,stroke:#d97706
    classDef store fill:#ecfdf5,stroke:#059669
    classDef answer fill:#e0f2fe,stroke:#0284c7
```

## 0. Prerequisites

| What | Why | Check |
|---|---|---|
| Git and Python 3.9 or later | To clone, and to run the two scripts on this page. They need no packages | `python --version` |
| Docker Engine or Docker Desktop with Compose v2 | Every service except MySQL runs in Compose | `docker compose version` |
| **MySQL 8 on the host**, port 3306 | The readings of the three buildings in the repository are kept there. The orchestrator reaches the host through `host.docker.internal:3306`. A new building of your own does not need it: its readings go into the PostgreSQL that comes with OntoSage | `mysql -h 127.0.0.1 -P 3306 -e "SHOW DATABASES"` |
| A language model | Reads the question and writes the reply. One of: Ollama on the host with `gpt-oss:20b` pulled (about 16 GB of GPU memory keeps it fully on the GPU), an OpenAI API key, or an Ollama Cloud key | `curl -s http://127.0.0.1:11434/api/tags` for Ollama |
| Memory | GraphDB is given up to 8 GB of heap and the orchestrator container a limit of 8 GB (`ORCHESTRATOR_MEM_LIMIT`) | |

## 1. Activate a building

OntoSage serves one building at a time. The active building is whichever folder is named
`input/`, with `.env` and `docker-compose.yml` beside it. A fresh clone has every building
parked, so these do not exist yet. One script activates a building:

```bash
git clone --branch development https://github.com/suhasdevmane/OntoSage.git
cd OntoSage
python scripts/use_building.py bldg1
```

It prints what it did:

```text
made   .env1
       from .env1.example, with passwords made for this computer
       Its readings are in your own MySQL: give the account MYSQL_USER there
       the password MYSQL_PASSWORD of this file
       The console's user and password: ADMIN_USERNAME, ADMIN_PASSWORD in it;
       the chat takes the same password, with admin@ontosage.local
bldg1 -> input
.env1 -> .env
docker-compose.bldg1.yml -> docker-compose.yml
```

`bldg2` and `bldg3` are activated the same way. Your `.env` is ignored by git; only the
templates are in the repository.

```mermaid
%% caption: Activating is renaming. A fresh clone has every building parked; the active one is whatever sits in input/, with docker-compose.yml and .env beside it.
flowchart LR
    subgraph parked["As cloned: all parked"]
        direction TB
        b1["bldg1/"]
        c1["docker-compose.bldg1.yml"]
        e1[".env1.example"]
        b2["bldg2/, bldg3/ ...<br/>stay parked"]:::ext
    end
    subgraph active["Active"]
        direction TB
        in["input/"]:::answer
        dc["docker-compose.yml"]:::answer
        env[".env<br/>with new passwords"]:::check
    end
    b1 -- "renamed" --> in
    c1 -- "renamed" --> dc
    e1 -- "copied and<br/>filled in" --> env

    classDef check fill:#fffbeb,stroke:#d97706
    classDef answer fill:#e0f2fe,stroke:#0284c7
    classDef ext fill:#ffffff,stroke:#94a3b8,stroke-dasharray:5 4
```

## 2. Look at `.env`

The script has filled in every password and set the language model to Ollama on this computer
(or to the model that another building in this clone uses). Open `.env` for three things:

| Setting | What to do |
|---|---|
| `ADMIN_USERNAME`, `ADMIN_PASSWORD` | Note them: this is your account for the console, and the password opens the chat too |
| `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_DATABASE` | Use them in step 3, or put in the ones your MySQL has already |
| `MODEL_PROVIDER` | `local` is Ollama with `OLLAMA_MODEL=gpt-oss:20b`. For another service set `openai` with `OPENAI_API_KEY`, or `cloud` with `OLLAMA_CLOUD_API_KEY`. It can be changed later on the console's **AI & Models** page |

If you copy a template by hand instead, replace every `CHANGE-ME` value: with
`STRICT_SECRETS=true` the orchestrator refuses to start while one remains. A hand-made copy also
answers in the older way, unless you add the values of `config/new_building_settings.txt`. Every
setting is described on [Configuration]({{ '/docs/configuration/' | relative_url }}).

## 3. Prepare MySQL

Create the database and a user the containers can reach. The user needs to create tables and
insert rows, because synthetic data sources write their own tables:

```sql
CREATE DATABASE sensordb;
CREATE USER 'ontosage'@'%' IDENTIFIED BY '<MYSQL_PASSWORD of .env>';
GRANT ALL PRIVILEGES ON sensordb.* TO 'ontosage'@'%';
```

MySQL must accept connections from Docker (on Linux, check `bind-address`). Then create the
narrow time-series tables, one per measured quantity:

```bash
mysql -u root -p sensordb < data/mysql-init/create_all_narrow_timeseries_tables.sql
```

bldg1's recorded readings are not part of the repository. With empty tables, structural questions
answer from the graph and reading questions report that no readings were found. Step 6 shows how
to generate synthetic readings.

## 4. Start the stack

```bash
docker compose up -d
docker compose logs -f orchestrator
```

The first boot builds the orchestrator image (it includes the embedding model, about 1.3 GB),
warms GraphDB and loads the building's Turtle files; allow several minutes. Ontology
initialisation retries by itself. Then:

```bash
curl -s http://127.0.0.1:8000/health | python -m json.tool
```

`data.status` should read `healthy`, and `data.building_id` should be `bldg1`. If the
orchestrator exits at once, its log names the cause: usually a placeholder password, or a
building identity that disagrees between `.env`, `input/building.yaml` and the Turtle prefixes.

## 5. Ask in the chat interface

Open **Open WebUI** at `http://127.0.0.1:3000` and sign in with the email in `OPENWEBUI_ADMIN_EMAIL`
(`admin@ontosage.local` unless you changed it) and the value of `OPENWEBUI_ADMIN_PASSWORD`, which the
setup script made the same as `ADMIN_PASSWORD`. This first account is made at the first start. Sign-up is
off: accounts for other people are made in the console under **Users & Access**, and each works in the
console and in the chat.

The role of the account decides what it may see. That needs `TRUST_FORWARDED_USER=true`, as in the
templates; with it off, everyone chats as one shared `readonly` identity. See
[Security & RBAC]({{ '/docs/security-rbac/' | relative_url }}).

Questions to start with, all from the repository's own question banks:

| Ask | What it exercises |
|---|---|
| *What can you do?* | OntoSage describes itself from the active building's configuration |
| *How many sensors does the building have?* | Structural answer from the graph alone |
| *What is the current temperature in zone 5.28?* | Graph plus a time-series read |
| *Show me floor 3 plan.* | Floor plan |
| *Where is the prayer room?* | Amenity triples |
| *Compare air quality between floor 1 and floor 5.* | Two-sided comparison over readings |
| *Show me the swimming pool temperature* | A referent the building does not have: the answer says so instead of using another sensor |

![A live reading in the chat interface]({{ '/assets/images/screenshots/chat-live-reading.png' | relative_url }})
*A reading answered in Open WebUI.*

When a turn has an evidence record, the answer ends with a collapsible "How I know this" panel
naming the sources behind it:

![The evidence panel under an answer]({{ '/assets/images/screenshots/chat-evidence-panel.png' | relative_url }})
*The evidence panel lists where each figure came from.*

![An honest decline]({{ '/assets/images/screenshots/chat-decline.png' | relative_url }})
*A question the building's data cannot answer is declined, not guessed.*

What happens behind each answer is described in
[How OntoSage answers]({{ '/docs/how-it-answers/' | relative_url }}) and
[Checks and honest answers]({{ '/docs/checks-and-honesty/' | relative_url }}).

## 6. Open the admin console

Open `http://127.0.0.1:3001` and sign in with `ADMIN_USERNAME` and `ADMIN_PASSWORD`.

- **Get started** shows what the building has and what is missing, measured on the running system.
- **Files** lists every file the building is made of, with a template for each kind.
- **Demonstration** (when `DATASOURCE_TOGGLES_ENABLED=true`, as in the bldg1 template) lists the
  sources with invented readings. **Regenerate** writes readings into a source's table, and the
  switch turns its questions on.
- **Ask (test)** asks a question and shows how it was answered.
- **Health** shows every service.

The `data-publisher` service also adds generated readings to bldg1's tables every 30 seconds, so
that questions about "now" have recent rows. Every page is described in
[Admin console]({{ '/docs/admin-console/' | relative_url }}).

## 7. Use the API directly

```bash
TOKEN=$(curl -s -X POST http://127.0.0.1:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"<admin user name>","password":"<password>"}' \
  | python -c "import sys,json; print(json.load(sys.stdin)['data']['session_token'])")

curl -s -X POST http://127.0.0.1:8000/chat \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"message":"How many sensors does the building have?","session_id":"demo"}'
```

The OpenAI-compatible endpoint that Open WebUI uses takes the pipeline key instead:

```bash
curl -s http://127.0.0.1:8000/v1/chat/completions \
  -H "Authorization: Bearer $PIPELINE_API_KEY" -H "Content-Type: application/json" \
  -d '{"model":"ontobot-pipeline","messages":[{"role":"user","content":"What can you do?"}]}'
```

All routes are listed in the [API reference]({{ '/docs/api-reference/' | relative_url }}).

## Interfaces

| Interface | Address | Notes |
|---|---|---|
| Chat (Open WebUI) | `http://127.0.0.1:3000` | Multi-turn conversation |
| Admin console | `http://127.0.0.1:3001` | The building's files, model, records, readings, users and settings |
| API and OpenAPI page | `http://127.0.0.1:8000/docs` | |
| GraphDB workbench | `http://127.0.0.1:7200` | SPARQL against the building graph |
| Qdrant dashboard | `http://127.0.0.1:6333/dashboard` | Vector collections |
| Adminer | `http://127.0.0.1:8093` | Browse MySQL and PostgreSQL |

Every port is bound to `127.0.0.1`. To let other people use the chat interface, put a reverse
proxy with TLS in front of port 3000 and read the checklist on
[Security & RBAC]({{ '/docs/security-rbac/' | relative_url }}). Chart and export links point at
`STATIC_BASE_URL` (by default the file server on port 8080), so set it to an address remote users
can reach.

## After a change

- Changed something in the console: it is in use at once, or the console says that it needs a
  restart and offers the button. Settings saved there are applied by that restart.
- Edited `.env` by hand: `docker compose up -d orchestrator`. This makes the container again;
  `docker compose restart` keeps the old settings.
- Edited a file in `input/` by hand: `docker compose restart orchestrator`. To test the change,
  flush the caches listed on
  [Configuration]({{ '/docs/configuration/' | relative_url }}#caches) as well, or a stored answer
  from before it comes back.
- Stamp the build so `/health` shows which commit is running:
  `GIT_SHA=$(git rev-parse --short HEAD) BUILD_TIME=$(date -u +%FT%TZ) docker compose build orchestrator`.

## Switch to another building

```bash
docker compose down
python scripts/use_building.py bldg2     # puts bldg1 back in its own folder and takes out bldg2
docker compose up -d
```

The script stops before it renames anything when a building is still running, when a name is
taken, or when the files disagree about which building they are. With `--dry-run` it only says
what it would do; with `--none` it puts the active building back and uses none. Each building
keeps its own state in `volumes/<BUILDING_ID>/`. `bldg2` also reads from
TimescaleDB and Cassandra, which run from an optional overlay:
`docker compose -f docker-compose.yml -f docker-compose.timeseries-backends.yml up -d`, seeded
with `python scripts/seed_timeseries_backends.py`. See
[Data sources]({{ '/docs/data-sources/' | relative_url }}).

## Next

- [Set up a new building]({{ '/docs/new-building/' | relative_url }}): your own, in the browser
- [Use OntoSage]({{ '/docs/using-ontosage/' | relative_url }}): how to ask, and how to read an answer
- [Admin console]({{ '/docs/admin-console/' | relative_url }}): every page of it
- [Stakeholder guide]({{ '/docs/stakeholder-guide/' | relative_url }}): what people can ask
