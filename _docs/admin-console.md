---
title: Admin Console
description: "Every page of the console: set up a building, add its files and readings, and look after it, in the browser."
layout: post
category: docs
permalink: /docs/admin-console/
date: 2026-07-19
---

The admin console is at **`http://127.0.0.1:3001`**. Everything about the active building is set up and
looked after here: its model, its readings, its records and documents, its drawings, opening hours,
access rules and accounts. This page describes each page of the console. To set up a building from the
beginning, follow [Set up a new building]({{ '/docs/new-building/' | relative_url }}).

![The Overview page]({{ '/assets/images/screenshots/console-overview.png' | relative_url }})
*The Overview page. The menu on the left has the groups Building, Data, People and System.*

```mermaid
%% caption: The pages of the console, by what you come to do.
mindmap
  root((Admin console))
    Begin
      Overview
      Get started
    Building
      Files
      Model from lists
      Records
      Readings
      Opening hours
      Access rules
      Ontology
    Data
      Databases
      Integrations
      Demonstration
    People
      Ask
      Questions and reports
      Users and Access
    System
      AI and Models
      Settings
      Services and Health
      Audit
      Guide
```

## Signing in

Press **Sign in** at the bottom of the menu. The first account is made at the first start, from
`ADMIN_USERNAME` and `ADMIN_PASSWORD` in `.env`. Almost every page needs an account with the role
*admin*. **Dark** at the top right changes the colours, and **Help** opens the page **Guide**.

## What happens to a file you send

```mermaid
%% caption: Every file goes the same way. One that cannot be used changes nothing, and the version before is always kept.
flowchart TB
    F(["A file"]):::user --> K["Put in its place<br/>by its name"]
    K --> C{"Checked:<br/>can it be used?"}:::check
    C -- no --> X["Refused, with the<br/>reason and the line"]:::stop
    C -- yes --> V[("The version before<br/>is kept")]:::store
    V --> S["Saved in the<br/>building's folder"]
    S --> U(["Used at once, or after<br/>a restart that the<br/>console offers"]):::answer

    classDef user fill:#f1f5f9,stroke:#475569
    classDef check fill:#fffbeb,stroke:#d97706
    classDef stop fill:#fef2f2,stroke:#dc2626
    classDef store fill:#ecfdf5,stroke:#059669
    classDef answer fill:#e0f2fe,stroke:#0284c7
```

Models, records, documents, drawings, opening hours and access rules count at once. The name of the
building, `building.yaml` and the settings count after a restart. The console then shows a yellow bar
with **Restart service**; the system is back after a minute or two. A few settings are read by other
parts of OntoSage and need `docker compose up -d` on the computer it runs on. The bar names those
settings and gives the command to copy.

## Overview

The state at a glance: services that are healthy, the active building, the language model, the number of
accounts, reports that are open, and how many steps of the setup are done.

## Get started

The steps of setting up a building, each with what is there and what is missing. It is measured on the
running system: the model step is done when there are rooms in it, the readings step when sensors have
readings. Below the steps:

- **Name and identity**: the name, and the namespace the model is written in. The namespace has to be the
  one after `@prefix bldg:` in your Brick files.
- **What it can answer now**: the kinds of question that work, each with an example, and for the others what
  is still needed.
- **What to put right in the model**: rooms without a floor, sensors without a unit and the like, the most
  important first.
- **Start another building**: the commands for a new building, and **Download this building's folder**.

![Get started]({{ '/assets/images/screenshots/setup-done.png' | relative_url }})
*Get started for a building with every step done.*

## Building

### Files

All files of the building, grouped by what they are for. Drop one or more files, or a `.zip` of them, on
the page. Each goes to its place by its name. **Edit** opens a text file; it is checked while you look,
and saved only when it can be used. In the same window you can choose an earlier version and put it back. **Remove** takes a file away; it stays under **Taken away** and can be put back.

Under **Can be added** are the files a building may have and this one has not, such as `recipes.yaml` for
its own limits or `rules.yaml` for alerts. **Write it here** opens a starter with an example. What each
file may contain is described in
[Files of a building]({{ '/docs/building-files/' | relative_url }}).

**What the drawings say**, at the foot, lists for each floor how many rooms were found, how many of
them are in the model, and their area.

![Files]({{ '/assets/images/screenshots/console-files.png' | relative_url }})
*The files of a building, and what can be added.*

### Model from lists

For a building without a Brick file. Download the Excel form, fill in a row for each room, piece of
equipment and sensor, and send it back. **Check** names every row that cannot be used and why. The page
shows the columns and the kinds of room, equipment and sensor it knows. The model it makes is an
ordinary Brick file, `<building>_model.ttl`, that you can download.

### Records

One card for each register: work orders, checks that are due, contracts, bookings, cleaning, events,
warranties and others. A register is filled in as a spreadsheet, or a row at a time on the page. **This
is the whole register** replaces what is there; **add to what is there** adds rows and changes the ones
with the same first column. All columns are listed in [Registers]({{ '/docs/registers/' | relative_url }}).

### Readings

Loads exports of sensor readings, in CSV or Excel, up to 400 MB at a time. They are read first and shown: how many sensors and readings, from when to when, which names no sensor has, and which
cells hold no reading. Nothing is loaded until you press **Load the readings**. Times are changed to UTC
from the timezone you choose, and units to the unit of the sensor in the model. For readings that keep
coming, connect their database on **Databases**.

![Exports that were read and not loaded yet]({{ '/assets/images/screenshots/setup-readings-check.png' | relative_url }})
*Exports are read first. Names that no sensor has can be given one here.*

### Opening hours

The week in ordinary writing, shown back as it was understood, and closures of the building, a floor or a
room.

### Access rules

What each role may see. A rule sets how many sensors or rooms a figure has to cover, how fine a reading may
be, and how many questions may be asked in a time. The line at the top says whether the rules are applied,
and the button beside it changes that. A role without a rule follows the rule for **Everyone**. When the
rules are applied and there is no rule for **Everyone**, a role without a rule gets no readings; the page names
such roles.

What people notice of a rule:

- When a rule sets how fine a reading may be, a question about this moment gets the average of the last such
  period, and the answer says so. A total or an average over a day is the same for everyone.
- The number of sensors or rooms applies to figures that show whether people are there. A count from one
  sensor, or from one room, is then refused, and the answer gives the rule as the reason. This also holds for a
  building with a single counter at its entrance.

![Access rules]({{ '/assets/images/screenshots/console-access.png' | relative_url }})
*Two rules: occupants get averages over three sensors or more; everyone else has no limits.*

### Ontology

For those who work with the model itself.

- **Search by meaning** finds sensors by meaning. It is rebuilt by itself after a change.
- **Amenities and written answers**: what the building offers, such as a prayer room, showers or a lift, and
  answers you write yourself, with the words people use to ask for them. **+ Add one** opens the form, and
  **Change** opens an entry again. They are saved in `<building>_capabilities.ttl`, and the fields come from
  the [OCBV schema]({{ '/docs/ocbv-schema/' | relative_url }}). The file is written as a whole, so comments you
  put in it by hand are not kept.
- **Loaded model files**: what is loaded of this building, file by file. **Take out** removes one and moves
  its file away; **Files** can put it back. Registers are changed on **Records**. Brick and the other
  vocabularies that come with OntoSage are listed below them and cannot be taken out.
- **Add Turtle by hand**: paste Turtle, check it, and load it.
- **SPARQL browser**: read-only questions to the graph.

![The dialog that adds an amenity or a written answer]({{ '/assets/images/screenshots/setup-written-answer.png' | relative_url }})
*An answer written by the building manager. It can be asked about as soon as it is saved.*

![SPARQL browser]({{ '/assets/images/screenshots/admin-sparql.png' | relative_url }})
*A query and its results.*

Writing Turtle by hand is covered in [Write TTL]({{ '/docs/write-ttl/' | relative_url }}) and
[Edit TTL in a running system]({{ '/docs/edit-ttl/' | relative_url }}).

## Data

### Databases

A card for each database that holds readings. A new building has one, `readings`, which is part of OntoSage;
the page **Readings** loads into it.

- **Test** connects and times a small query. **Data** shows how many rows there are and the newest ones.
- **Register sensors** says which sensors are in this database, with a form, a CSV or Turtle.
- **Verify** compares the sensors in the model with the ones that have readings.
- **+ Add connection** adds a database. **Guided setup** does the same in steps: connect, describe the
  sensors, check. Say whether the readings in it were measured or made up; answers and pages then show
  it. The password is kept in `.env`.

![Databases]({{ '/assets/images/screenshots/console-databases.png' | relative_url }})
*A connection with its actions. All 28 sensors of the model have readings in it.*

See [Data sources]({{ '/docs/data-sources/' | relative_url }}).

### Integrations

Data from other services, such as the weather (`feeds.yaml`), and the ways to send an alert
(`channels.yaml`), with **Test-send**. Both files are edited on **Files**.

### Demonstration

Made-up sensors that can be switched on to try a kind of question before the building measures it. They are
described in `datasources.yaml`, and switching needs `DATASOURCE_TOGGLES_ENABLED=true`. Leave them off for
a building with sensors of its own. The panel on the right counts how many sensors of the building are
real, simulated or not stated.

## People

### Ask (test)

Asks a question as people do in the chat and shows the answer, with its chart if it has one and with where
it came from. **Looked up** in that panel names what was read: which quantity, where, and from when to when.
The suggestions below the box are made from what this building can answer.

![Ask]({{ '/assets/images/screenshots/setup-ask.png' | relative_url }})
*A question asked in the console.*

### Questions & reports

**Questions without an answer** lists what people asked and did not get, how often, why, and a button to the
page where it can be added: a register, a document, a sensor, or an answer you write yourself on
**Ontology**. Who asked is not shown. **Reports** lists the faults, complaints, safety matters and
ideas that people sent in the chat, and the alerts that the building's own rules raised. Change the status of
a report as it is dealt with.

![Questions without an answer, and reports]({{ '/assets/images/screenshots/console-questions.png' | relative_url }})
*What people did not get is the best guide to what to add next.*

### Users & Access

Accounts, each with a role: *admin*, *facility manager*, *analyst*, *operator*, *occupant* or *read only*. Add
an account, change its role, set a new password or delete it. One account serves this console and the chat:
the person signs in to the chat with the email and the same password. A new password works in both at once
and ends the sessions of that person in the console; a deleted account can use neither, and its
conversations are deleted with it. An account without an email is for the console only.

For a building that was set up before this was joined, put the chat's own administrator in
`OPENWEBUI_ADMIN_EMAIL` and `OPENWEBUI_ADMIN_PASSWORD`. Without them the two keep separate accounts, and the
page says so when you save.

**Role → data-source access** limits a role to some of the demonstration sources. What each role may do is
listed in [Security & RBAC]({{ '/docs/security-rbac/' | relative_url }}).

## System

### AI & Models

The language models that are set up, which one answers, and which one stands in when it cannot be reached.
**+ Add a model** connects one: Ollama on this computer, a server of your own, or a hosted service with a
key. **Try it** asks it a question that has to be looked up. **Use this one** changes to it after a restart,
and the same button on the earlier model changes back. All of it, step by step:
[Choose a language model]({{ '/docs/language-models/' | relative_url }}).

![The AI and Models page]({{ '/assets/images/screenshots/console-models.png' | relative_url }})
*Two models are set up. One answers, the other stands in.*

**Search by meaning** is a smaller model that finds the document a question is about. After a change of
that one the documents have to be indexed again.

### Settings (.env)

Every setting, with a filter. Passwords and keys are hidden; leave such a field as it is to keep its value.
**Config backup** downloads what was set in the console, without passwords. What each setting does is in
[Configuration]({{ '/docs/configuration/' | relative_url }}).

### Services, Health and Audit

**Services** opens the tools that belong to OntoSage, such as the GraphDB workbench. **Health** shows
whether each part works now. **Audit** lists the last 200 changes made in the console: who, what, when and
whether it worked, failed attempts included.

### Guide

A short version of this page inside the console.

## How it is built

```mermaid
%% caption: The console is a static page. nginx serves it and passes its calls to the orchestrator, which checks the permission of each one as for any other client.
flowchart LR
    B(["Browser<br/>127.0.0.1:3001"]):::user --> N["config-panel<br/>nginx, HTML, JavaScript"]
    N -- "/api, /auth,<br/>/health, /chat" --> O["Orchestrator :8000<br/>checks the permission"]:::check
    O --> G[("GraphDB, Redis,<br/>PostgreSQL, Qdrant")]:::store
    O --> F["The building's folder<br/>input/, and .env"]:::answer

    classDef user fill:#f1f5f9,stroke:#475569
    classDef check fill:#fffbeb,stroke:#d97706
    classDef store fill:#ecfdf5,stroke:#059669
    classDef answer fill:#e0f2fe,stroke:#0284c7
```

The source is in `config-panel/html/`: plain HTML and JavaScript without a build step. The calls it makes are
listed in the [API reference]({{ '/docs/api-reference/' | relative_url }}). `frontend/` in the repository
holds an older portal that no service starts.

## See also

- [Set up a new building]({{ '/docs/new-building/' | relative_url }}): the console in order of use.
- [Files of a building]({{ '/docs/building-files/' | relative_url }}) and [Registers]({{ '/docs/registers/' | relative_url }}): what each file and register may contain.
- [Security & RBAC]({{ '/docs/security-rbac/' | relative_url }}): the roles.
