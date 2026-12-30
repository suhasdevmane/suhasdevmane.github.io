---
title: How a Building Is Kept
description: "What a building is on disk, how to switch between buildings, the start-up check, readiness and old images."
layout: post
category: docs
permalink: /docs/onboarding-building/
date: 2026-07-12
mermaid: true
---

This page is about what lies underneath: the two halves every answer needs, what a building is on
disk, how to switch between buildings, what is checked at the start, and how to see whether a
building is ready. It is for whoever installs and looks after the system.

To set a building up, use one of these pages instead:

| You want to | Page |
|---|---|
| Set up a building **in the browser** | [Set up a new building]({{ '/docs/new-building/' | relative_url }}) |
| Set up a building **by writing its files** | [Use your own building, in files]({{ '/docs/your-own-building/' | relative_url }}) |
| Know what one file may contain | [Files of a building]({{ '/docs/building-files/' | relative_url }}) |

OntoSage serves **one building at a time**. A new building never changes code: it is files in
`input/`, values in `.env`, rows in a database, and work in the console.

---

## Both halves, or no answer

```mermaid
%% caption: A reading is answerable only when the point is in the graph AND its rows are in a registered store, joined by the timeseries reference.
flowchart LR
    A["(a) the point is a triple in the graph<br/>there is a CO2 sensor in Room 1.01"] -- "ref:hasTimeseriesId<br/>+ ref:storedAt" --> B[("(b) its readings are rows<br/>in a registered store")]:::store
    B --> OK(["Answerable"]):::answer

    classDef store fill:#ecfdf5,stroke:#059669
    classDef answer fill:#e0f2fe,stroke:#0284c7
```

Rows without triples are invisible, because nothing says what they measure. Triples without rows
answer structural questions (*"how many CO2 sensors are there?"*) but not *"what is it now?"*.
When a half is missing OntoSage says so rather than offering another sensor's value.

```mermaid
%% caption: The five parts of a building. The first two are required for any answer; each of the others widens what can be answered.
flowchart LR
    subgraph req["Required"]
        direction LR
        I["1 · Identity<br/>building.yaml"]:::check --> O["2 · Ontology<br/>TTL in input/"]:::check
    end
    subgraph opt["Each widens the answers"]
        direction LR
        D[("3 · Sensor data<br/>database registered,<br/>points linked")]:::store --> DOC["4 · Documents<br/>input/documents/"]
        DOC --> FP["5 · Floor plans<br/>PDF / DWG per floor"]
    end
    O --> D

    classDef check fill:#fffbeb,stroke:#d97706
    classDef store fill:#ecfdf5,stroke:#059669
```

Identity and ontology are required: without them nothing can be answered. Sensor data,
documents and floor plans each widen what can be answered.

---

## What a building is on disk

A building is three things with fixed names when active, and its own names when parked:

| | Active | Waiting |
|---|---|---|
| Building files | `input/` | `<id>/` |
| Environment and passwords | `.env` | `.env.<id>`; for `bldg1` to `bldg4`, `.env1` to `.env4` |
| Compose file | `docker-compose.yml` | `docker-compose.<id>.yml` |

Per-building state lives in `volumes/<BUILDING_ID>/`: GraphDB, Qdrant, Redis, Postgres, Mongo,
floor-plan renders, and the `artifacts/` folder that records which TTL files were uploaded. The
`COMPOSE_PROJECT_NAME` in `.env` (`ontosage_<building_id>`) names the containers' project and
images. Container names are fixed, so only one building can run at a time.

A fresh clone has no active building: the repository holds the waiting folders, the compose
files and `.env<N>.example` templates, never a real `.env`.

### The `input/` folder

The active building's files sit directly in `input/`. The most important ones are below;
[Files of a building]({{ '/docs/building-files/' | relative_url }}) describes all of them, and the
console's **Files** page shows which ones your building has.

| File | Required | Purpose |
|---|---|---|
| `building.yaml` | yes | `building_id`, `building_name`, `ontology_namespace`, `ontology_prefix`, `timezone`, `storage.databases`, actuation settings |
| `env.building` | yes | A copy of the identity values from `.env`, so a parked folder still says which building it is |
| `*.ttl` | yes | The building's graph, loaded into GraphDB at start-up ([Write TTL]({{ '/docs/write-ttl/' | relative_url }})) |
| `Brick_v1.4.ttl`, `Brick+extensions.ttl` | yes | The Brick schema; keep them |
| `database_registry.yaml` | yes, for readings | Maps each `ref:storedAt` key to a database connection and adapter |
| `<building_id>_capabilities.ttl` | no | Amenities and knowledge topics |
| `concepts.ttl` | no | The building's own lay terms |
| `documents/` | no | Policies, manuals and record documents. `.md`, `.txt` and `.pdf` files are indexed (a PDF through its text layer; a scanned PDF without one is reported as not indexed) |
| `<label> floor <N>.pdf` / `.dwg` / `.dxf` | no | Floor plans |
| `feeds.yaml`, `rules.yaml`, `channels.yaml`, `recipes.yaml`, `intents.yaml`, `personas/` | no | Live feeds, alert rules, notification channels, calculation recipes, building-specific intents and personas |

The OCBV schema and the shared lay-term concepts are in `ontology/` at the repository root and
load for every building. Sensor readings never go in `input/`: they belong in a database.

---

## Activate, park and swap buildings

Switching is renaming, and one script does it:

```bash
docker compose down
python scripts/use_building.py riverside
docker compose up -d
```

```mermaid
%% caption: Switching buildings. Stop first: renaming while the stack runs leaves the containers with an empty input folder.
flowchart TB
    R1(["bldg1 running"]):::answer --> S["docker compose down"]:::check
    S --> P["use_building.py puts bldg1 back<br/>input/ → bldg1/<br/>.env → .env1<br/>docker-compose.yml →<br/>docker-compose.bldg1.yml"]
    P --> A["and takes riverside out<br/>riverside/ → input/<br/>.env.riverside → .env<br/>docker-compose.riverside.yml →<br/>docker-compose.yml"]
    A --> U["docker compose up -d"]
    U --> R2(["riverside running"]):::answer

    classDef check fill:#fffbeb,stroke:#d97706
    classDef answer fill:#e0f2fe,stroke:#0284c7
```

| Command | What it does |
|---|---|
| `python scripts/use_building.py riverside` | Puts the active building back and makes `riverside` the active one |
| `python scripts/use_building.py riverside --dry-run` | Only says what it would rename |
| `python scripts/use_building.py --none` | Puts the active building back and uses none |

The script renames everything or nothing. It stops first when a building is still running, when a
name is taken, or when `building.yaml` and `.env` name different buildings. For a building that
came with the repository and has no `.env` file yet, it makes one from the template, with new
passwords.

A building whose graph store is cold can take several minutes before
`http://127.0.0.1:8000/health` answers. The first start creates the GraphDB repository and loads
every Turtle file; this retries by itself.

If you move the files by hand instead, `BUILDING_ID` in `.env`, `building_id` in
`input/building.yaml` and `BUILDING_ID` in `input/env.building` must all name the same building,
and `COMPOSE_PROJECT_NAME` in `.env` must be `ontosage_<id>`.

---

## Check the files before a start

`read_back.py` reads a building's folder the way the running system does, and says what it
understood and what to put right, the most important first. Nothing has to run, and nothing is
changed:

```bash
pip install -r orchestrator/requirements.txt     # once
python scripts/read_back.py riverside            # a waiting building; "input" for the active one
```

Without Python packages on your computer, use a building that is running already: the console
makes the same check of every file that you add on the **Files** page.

---

## The TTL check that stops a bad start

Before it loads anything, the orchestrator checks every building TTL file in `input/`
(`orchestrator/services/ttl_validator.py`). A file that does not parse, lacks the building's
`@prefix bldg:`, or binds it to a different namespace from `building.yaml` stops the start-up.
The log says which file and why:

```bash
docker compose logs --tail=50 orchestrator | grep ttl_validator
```

```mermaid
%% caption: The start-up check. Any failure stops the start, and the container keeps restarting until the file is fixed; warnings are logged and the start continues.
flowchart TD
    B(["Orchestrator starts"]) --> F["Each building TTL file in input/"]
    F --> P{"Parses?"}:::check
    P -- no --> X["Start-up stops<br/>log names the file"]:::stop
    P -- yes --> PX{"Declares<br/>@prefix bldg: ?"}:::check
    PX -- no --> X
    PX -- yes --> NS{"Same namespace as<br/>building.yaml?"}:::check
    NS -- no --> X
    NS -- yes --> L(["Loaded into its named graph"]):::answer
    X -. "restarts automatically" .-> B

    classDef check fill:#fffbeb,stroke:#d97706
    classDef stop fill:#fef2f2,stroke:#dc2626
    classDef answer fill:#e0f2fe,stroke:#0284c7
```

Because the orchestrator restarts automatically, a failed check shows as a container that keeps
restarting. Fix the file, run the
[offline check]({{ '/docs/write-ttl/#validate-offline-before-a-restart' | relative_url }}), and
start again. Warnings (an `@base` that differs from the namespace, a file with no triples in the
namespace) are logged and the start continues.

---

## Onboard through the admin console

Every part of a building can be added in the console, with no file edited by hand. What you add
there is written to the active building's `input/` folder, so the next start brings it back.

| Part | Console page | What it writes |
|---|---|---|
| Name, timezone, namespace | **Get started** | `building.yaml` |
| Floors, rooms, equipment, sensors | **Model from lists**, or **Files** for Turtle files | `<id>_model.ttl`, or your own files |
| Readings | **Readings** for exports; **Databases** for a database you have | Rows in the store, `database_registry.custom.yaml` and settings in `.env` |
| Registers, policies, manuals | **Records**, **Files** | `documents/` |
| Floor plans | **Files** | `<name> floor <N>.pdf`, `.dwg` or `.dxf` |
| Opening hours and closures | **Opening hours** | `<id>_calendar.ttl` |
| Who may see what | **Access rules**, **Users & Access** | `<id>_policies.ttl`; accounts in PostgreSQL |

[Set up a new building]({{ '/docs/new-building/' | relative_url }}) takes these pages in order, and
[Admin console]({{ '/docs/admin-console/' | relative_url }}) describes each of them.

---

## Readiness

The console's **Get started** page shows how ready the building is. Each part is measured on the
running system: rooms are counted in the graph, and a sensor counts as answerable only when there
are rows for it in its store. For a program, the same report is
`GET /api/v1/admin/onboarding/status`:

| Step | Blocking | Done when |
|---|---|---|
| `identity` | yes | `building.yaml` has an id, a name and a namespace that is not the `http://example.org/` placeholder |
| `ontology` | yes | The graph holds at least one space (an instance of `brick:Room` or a subclass) in the building's namespace |
| `timeseries` | no | A store is registered, the graph declares sensors for it, and some of those sensors have rows |
| `documents` | no | `input/documents/` holds at least one `.md`, `.txt` or `.pdf` file |
| `floor_plans` | no | The floor plans that were read hold at least one space; the detail gives the share of them that is linked to a room of the model |

`can_answer` is true when both blocking steps are done. The same response lists capabilities
(ranking, forecasting and others) with what is missing for each one that is locked. The command-line
version of that capability list runs inside the container:

```bash
docker exec ontosage-orchestrator python /app/scripts/check_onboarding.py
```

---

## Stale images

Compose builds one image per project and service (`ontosage_<building_id>-orchestrator`,
`ontosage_<building_id>-graphdb-rag-service`, and so on). Neither `docker compose restart` nor a
plain `docker compose up -d` rebuilds an image that already exists, so a building you have not
started for a while runs whatever its images contained when they were built.

```bash
docker compose images                       # the CREATED column shows each image's age
docker compose build orchestrator           # rebuild one service
docker compose up -d                        # recreate containers from the new images
```

The orchestrator's Python source is bind-mounted, so a code change reaches it on restart. A
change to its requirements or Dockerfile, and any change to a service whose source is not mounted
(such as `rag-service`), needs a rebuild.

---

## Verify

1. `curl -s http://127.0.0.1:8000/health` returns 200 and names the active building. The
   console's **Overview** page shows the same: the active building, how many services are
   healthy, and which language model answers.
2. The graph holds your building: run the room, point and reference counts in
   [Check your graph with SPARQL]({{ '/docs/write-ttl/#check-your-graph-with-sparql' | relative_url }}).
3. Ask a structural question and a reading question, on the console's **Ask (test)** page or in the
   chat interface:
   - *"How many temperature sensors are in this building?"* needs only the graph;
   - *"What is the temperature in Room 1.01 right now?"* needs both halves.

If the first is answered and the second reports no data, the graph half is in place and the
readings half is not: check the `ref:storedAt` key, the registry entry and the rows.

`python scripts/certify_building.py --expect <building_id> --preflight-only` checks from the host
that every service is healthy, that the expected building is the one being served and that the
language model answers, flushes the response cache, and reports the timeseries-reference fan-out,
which should be close to 1.00 references per identifier.

## See also

- [Set up a new building]({{ '/docs/new-building/' | relative_url }}): in the browser, end to end.
- [Use Your Own Building, in Files]({{ '/docs/your-own-building/' | relative_url }}): the same by hand.
- [Write TTL for Your Building]({{ '/docs/write-ttl/' | relative_url }}): what goes in the TTL.
- [Edit TTL in a Running System]({{ '/docs/edit-ttl/' | relative_url }}): changing the graph live.
- [Configuration]({{ '/docs/configuration/' | relative_url }}): every `.env` and `input/` setting.
- [Data Sources]({{ '/docs/data-sources/' | relative_url }}): databases and adapters.
- [Admin Console]({{ '/docs/admin-console/' | relative_url }}): the console's pages.
