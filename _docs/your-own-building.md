---
title: Use Your Own Building, in Files
description: "The same work as in the console, done in files: identity, Turtle, registry, checks before a start."
layout: post
category: docs
permalink: /docs/your-own-building/
date: 2026-07-11
---

> **Prefer the browser?** [Set up a new building]({{ '/docs/new-building/' | relative_url }}) does all of
> this in the admin console, with spreadsheets instead of Turtle and exports instead of a database. This
> page is for those who keep the building's files themselves, for example in version control.

This page takes you from a fresh clone to your own building answering questions, working in files. It
is for someone with a building model (or the knowledge to write one) and a database of readings. It
covers choosing an identity, creating the building's files, connecting its data, starting it, and
checking both halves of the answer path.

OntoSage ships with three buildings: `bldg1` (Cardiff University's Abacws), `bldg2` and `bldg3`.
They are test fixtures. They let a fresh clone show a working system and let portability be
tested on more than one model. Nothing in the core code knows them. Your building uses the same
slots, and onboarding it means adding data and configuration, never code. If you find yourself
editing Python to make your building work, report it as a defect.

```mermaid
%% caption: The six steps on this page. Steps 1 to 4 are files you write; step 5 is a rename and one command; step 6 asks one question per half.
flowchart TB
    S1["1 · Identity<br/>id, namespace,<br/>project name"] --> S2["2 · Create the set<br/>folder, .env,<br/>compose file"]
    S2 --> S3["3 · Write the graph<br/>TTL, checked offline"]:::check
    S3 --> S4[("4 · Connect readings<br/>database_registry.yaml")]:::store
    S4 --> S5["5 · Activate<br/>rename, compose up"]
    S5 --> S6(["6 · Verify<br/>both halves"]):::answer

    classDef check fill:#fffbeb,stroke:#d97706
    classDef store fill:#ecfdf5,stroke:#059669
    classDef answer fill:#e0f2fe,stroke:#0284c7
```

---

## The two halves

A question about a reading is answerable when both halves exist:

```mermaid
%% caption: Both halves are needed. The graph says what a series measures and where it is; the store holds its values. Either half alone answers less, and OntoSage says which half is missing.
flowchart LR
    subgraph a["(a) the graph"]
        A1["there IS a CO2 sensor<br/>in Room 1.01"]
    end
    subgraph b["(b) a registered store"]
        B1[("its readings,<br/>rows keyed by its uuid")]:::store
    end
    A1 -- "ref:hasTimeseriesId<br/>+ ref:storedAt" --> B1
    B1 --> OK(["Answerable: what is the<br/>CO2 in Room 1.01 now?"]):::answer
    A1 -. "graph alone" .-> G(["Structural answers only:<br/>how many CO2 sensors?"]):::check
    B1 -. "rows alone" .-> R(["Invisible: nothing says<br/>what the series measure"]):::stop

    classDef store fill:#ecfdf5,stroke:#059669
    classDef check fill:#fffbeb,stroke:#d97706
    classDef stop fill:#fef2f2,stroke:#dc2626
    classDef answer fill:#e0f2fe,stroke:#0284c7
```

A database full of readings with no graph is invisible: OntoSage cannot know what the series
measure. A graph with no readings answers structural questions (*"how many CO2 sensors are
there?"*) but not *"what is it now?"*. When a half is missing, OntoSage says so instead of
offering a number from somewhere else.

---

## Step 1: choose an identity

Pick three values and keep them identical everywhere they appear:

| Value | Example | Used for |
|---|---|---|
| Building id | `riverside` | `BUILDING_ID`, the folder name when parked, `volumes/riverside/` |
| Namespace | `http://riverside.example/building#` | Every instance IRI; must match `@prefix bldg:` in every TTL file |
| Project name | `ontosage_riverside` | `COMPOSE_PROJECT_NAME`: containers and images |

**Use a new id.** All per-building state (GraphDB, Qdrant, Redis, Postgres, Mongo, uploaded
files' records) lives in `volumes/<BUILDING_ID>/`. A new id starts from empty stores. Reusing
`bldg1` would load your triples into Abacws's graph, and counts and *"what is in this
building"* answers would mix two buildings. If you must reuse an id, stop the stack and delete
`volumes/<id>/` first.

**Use a namespace you control**, ending in `#` or `/`. The readiness check treats one that starts
with `http://example.org/` as unset.

---

## Step 2: create your building's set

One command makes the whole set beside the test buildings, which stay as they are:

```bash
python scripts/new_building.py riverside --name "Riverside House" \
    --namespace "http://riverside.example/building#" --timezone Europe/London \
    --unit "temperature=°C"
```

| It makes | With |
|---|---|
| `riverside/` | `building.yaml`, `database_registry.yaml`, `env.building`, an example model, an empty form for what the building does by itself, the Brick vocabulary, and a `README.md` that says what goes where |
| `.env.riverside` | the identity, a new random password for every part, and the language model that another building on this computer uses (or Ollama) |
| `docker-compose.riverside.yml` | the services, with the publisher of made-up readings switched off |

Nothing that exists is overwritten and nothing is started. `--unit` gives the unit of sensors that state
none; it can be repeated. What follows explains the files, so that you can change them.

### `riverside/building.yaml`

```yaml
building_id: riverside
building_name: Riverside House
ontology_namespace: "http://riverside.example/building#"
ontology_prefix: bldg
timezone: "Europe/London"

storage:
  databases:
    - readings
    - riverside_iaq
```

`storage.databases` lists the database keys whose adapters are built (Step 4); `readings` is the store
that is part of OntoSage. The demonstration buildings' `building.yaml` files show the other optional
blocks (actuation, floor-plan aliases, evidence policy).

### `.env.riverside`

The identity and the passwords are filled in. Add the account of your own database if you use one.
With `STRICT_SECRETS=true` the orchestrator refuses to start while any credential is still a placeholder
or a shipped default.

```bash
BUILDING_ID=riverside
BUILDING_NAME=Riverside House
BUILDING_NAMESPACE=http://riverside.example/building#
BUILDING_PREFIX=bldg
BUILDING_TIMEZONE=Europe/London
MYSQL_DATABASE=riverside_sensordb
COMPOSE_PROJECT_NAME=ontosage_riverside
```

The model provider (`MODEL_PROVIDER`, `OLLAMA_MODEL` and related keys) and the admin account
(`ADMIN_USERNAME`, `ADMIN_PASSWORD`) are covered in
[Configuration]({{ '/docs/configuration/' | relative_url }}). Every `.env*` file is ignored by
git; keep it that way.

### `riverside/env.building`

The same identity lines, in the folder itself, so a building that waits still says which one it is. If
you change the identity, change it here too.

---

## Step 3: write the graph

Write your building as TTL files in `riverside/`: the building, floors and rooms, points with
their units, one timeseries reference per point, equipment, and optionally capabilities, records
and lay terms. [Write TTL for Your Building]({{ '/docs/write-ttl/' | relative_url }}) is the
tutorial, with a snippet and a check for each step.

OntoSage reads the classes you already use. A model written in Brick needs the least work; the
TTL rules that matter are the ones in that tutorial (the `bldg:` prefix, labels people can name,
IRIs for relations, and one complete reference per point).

Before you go further, have the folder read back to you, from the repository root with the
orchestrator's Python requirements installed (`pip install -r orchestrator/requirements.txt`):

```bash
python scripts/read_back.py riverside
```

It lists what was understood of every file (floors, rooms, equipment, sensors with their units, records,
documents) and what cannot be used, the most important first. Nothing has to run, and nothing is
changed. Run it again after every change.

---

## Step 4: connect the readings

Add a `riverside/database_registry.yaml` with one entry per store, keyed by the name your TTL's
`ref:storedAt` uses:

```yaml
databases:
  riverside_iaq:                    # matches ref:storedAt bldg:riverside_iaq
    type: mysql_narrow              # rows of (uuid, datetime, value)
    table: iaq_readings
    host: "${MYSQL_HOST:-mysql}"
    port: "${MYSQL_PORT:-3306}"
    user: "${MYSQL_USER}"
    password: "${MYSQL_PASSWORD}"
    database: "${MYSQL_DATABASE}"
    nature: real                    # real | synthetic, shown as provenance
    note: "Riverside BMS historian"
```

- **Narrow tables** (`type: mysql_narrow` with `table:`) hold rows of `uuid`, `datetime`,
  `value`. Several can coexist, one per modality. This shape scales.
- **Wide tables** (`type: mysql`) hold one column per series identifier. MySQL limits a row to
  about 1,017 columns, so large estates outgrow them.
- PostgreSQL, TimescaleDB and Cassandra are supported, and a building can use several stores at
  once: each point's `ref:storedAt` key chooses its store.
  [Data Sources]({{ '/docs/data-sources/' | relative_url }}) lists the adapters.

Store times in UTC. The database must be reachable from the orchestrator container: the
demonstration compose file points `MYSQL_HOST` at `host.docker.internal`, which is the Docker
host.

You can also add connections and sensors later on the console's Databases page, without editing
these files; see
[How a building is kept]({{ '/docs/onboarding-building/#onboard-through-the-admin-console' | relative_url }}).

The compose file has a `data-publisher` service that writes generated readings for the test
buildings. `new_building.py` switched it off for yours, so nothing synthetic is written into your store.

---

## Step 5: activate and start

If another building is running, stop it first with `docker compose down`. Then:

```bash
python scripts/use_building.py riverside

docker compose up -d
curl -s http://127.0.0.1:8000/health      # repeat until it returns 200
```

The first start builds the images, creates the GraphDB repository and loads every TTL file; a
large model can take several minutes. If the orchestrator keeps restarting, a TTL file failed the
start-up check and the log names it:

```bash
docker compose logs --tail=50 orchestrator | grep ttl_validator
```

`use_building.py` puts the building that was active back in its own folder and takes yours out. What it
renames is described in
[How a building is kept]({{ '/docs/onboarding-building/#activate-park-and-swap-buildings' | relative_url }}).
To switch back later, run it with the other building's name.

---

## Step 6: verify both halves

Open the admin console at `http://127.0.0.1:3001`, sign in as the admin, and use **Ask (test)**,
or ask in the chat interface:

```
Half (a), the graph:       "How many temperature sensors are in this building?"
Half (b), the readings:    "What is the temperature in Room 1.01 right now?"
```

Then compare the sensors of the model with those that have readings. The console's **Get started**
and **Readings** pages say how many of them have readings and how many reported in the last 24
hours; each connection's **Verify** button on the Databases page gives the same figures for one store.
A sensor that is in the graph and never has readings has a wrong `ref:hasTimeseriesId`, a wrong
`ref:storedAt` key, or no rows. The SPARQL checks in
[Write TTL]({{ '/docs/write-ttl/#check-your-graph-with-sparql' | relative_url }}) find which.

---

## Pitfalls

| Symptom | Cause | Fix |
|---|---|---|
| The orchestrator keeps restarting; the log mentions `@prefix bldg:` | A TTL file without the prefix, or with a namespace that differs from `building.yaml` (often a trailing `#`) | Make them identical; run `read_back.py`; start again |
| The orchestrator refuses to start and lists secrets | `STRICT_SECRETS=true` and a credential is still `CHANGE-ME` or a default | Set real values in `.env` |
| Structural questions work; readings never do | Missing `ref:storedAt`, a key not in `database_registry.yaml` or not in `storage.databases`, a wrong identifier, or no rows | Run the SPARQL checks; check the key in both YAML files |
| Answers mention a building you never loaded | A reused `BUILDING_ID` whose `volumes/<id>/` still holds the old graph | Use a new id, or stop the stack and delete that folder |
| A room exists but questions about it are declined | Its label and IRI lack the number or words people use | See [names the referent check can find]({{ '/docs/write-ttl/#names-the-referent-check-can-find' | relative_url }}) |
| Rows added to a wide table are not found for a few minutes | The wide-table adapter caches the table's columns for 5 minutes | Load data before start-up, or restart the orchestrator |
| A wide table refuses more sensors | MySQL's limit of about 1,017 columns per row | Move those series to a narrow `(uuid, datetime, value)` table |
| `.env` changes have no effect | `docker compose restart` keeps the environment the container was created with | Use `docker compose up -d` |
| A fix in the source does not appear | The service's image predates it | `docker compose build <service>` then `docker compose up -d` |

---

## See also

- [Set up a new building]({{ '/docs/new-building/' | relative_url }}): the same in the browser.
- [Files of a building]({{ '/docs/building-files/' | relative_url }}): every file and what it may contain.
- [Quick Start]({{ '/docs/quickstart/' | relative_url }}): run a demonstration building first.
- [Write TTL for Your Building]({{ '/docs/write-ttl/' | relative_url }}): the graph, step by step.
- [Edit TTL in a Running System]({{ '/docs/edit-ttl/' | relative_url }}): changing it later.
- [How a building is kept]({{ '/docs/onboarding-building/' | relative_url }}): switching, the start-up check, readiness.
- [Configuration]({{ '/docs/configuration/' | relative_url }}): every environment variable.
- [OCBV Schema]({{ '/docs/ocbv-schema/' | relative_url }}): the capability vocabulary.
