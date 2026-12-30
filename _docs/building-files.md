---
title: Files of a Building
description: "Every file a building can have: what it gives, whether it is needed, and when a change is used."
layout: post
category: docs
permalink: /docs/building-files/
date: 2026-07-12
---

<!-- Made by scripts/files_reference.py in the OntoSage repository. Change it there. -->

This page lists every file that OntoSage reads for a building, what each one gives, and when a new
version is used. All of them can be sent, changed, downloaded and taken away on the **Files** page of
the [admin console]({{ '/docs/admin-console/' | relative_url }}); each new version is checked before it
is saved, and the one before it is kept.

You need very few of them to begin. The console writes several for you:

| What you do in the console | The file it writes |
|---|---|
| Fill in the three lists on **Model from lists** | `<building id>_model.ttl` |
| Set hours and closures on **Opening hours** | `<building id>_calendar.ttl` |
| Send a spreadsheet on **Records** | `documents/<register>.md` |
| Set rules on **Access rules** | `<building id>_policies.ttl` |
| Send an export on **Readings** | none: readings go into the database, never into a file |

To set up a building step by step, start with
[Set up a new building]({{ '/docs/new-building/' | relative_url }}).

## How a file finds its place

OntoSage knows a file by its **name**. A `*` below stands for any words. A drawing is recognised by the
floor in its name, so `Riverside level 1.pdf` is kept as the plan of floor 1, and a PDF with no floor in
its name is kept as a document. You can also send a `.zip` of several files. A file whose name fits
nothing on this page is refused, with a sentence that says so.

"Applies" says when a new version is used. "After a restart" means the **Restart service** button that
the console then shows; the system is back after a minute or two.

## The building

What the building is, and what is in it.

| File | What it gives | Needed | Applies |
|---|---|---|---|
| `building.yaml` | **Building settings.** The timezone, the units of sensors that state none, the stores in use, and whether anything may be switched. | Yes | After a restart |
| `*_calendar.ttl` | **Opening hours and closures.** When the building is open, and when it or a part of it is closed. The Opening hours page writes this file. |  | At once |
| `*_capabilities.ttl` | **Amenities and written answers.** What people look for and what they ask that no sensor says. The Ontology page writes this file. |  | At once |
| `*_policies.ttl` | **Rules about who may see what.** The rules that hold back answers from some people. The Access rules page writes this file. |  | At once |
| `*.ttl` | **Building model.** Floors, rooms, equipment and sensors, in Brick or RealEstateCore. Any number of files. | Yes | At once |

<details markdown="1"><summary>A first version of <code>building.yaml</code></summary>

{% raw %}
```yaml
# What OntoSage has to be told that the model does not say.

building_id: {ID}
building_name: "{NAME}"

# The namespace of the building's own things: the same, letter for letter, as in the @prefix line
# of its Turtle files.
ontology_namespace: "{NAMESPACE}"
ontology_prefix: bldg

# "Today", "at nine" and "last night" are read in this timezone.
timezone: "{TIMEZONE}"

# What readings are in, for sensors that state no unit of their own. One line for each quantity.
# units:
#   temperature: "°F"
#   air flow: cfm

# The stores in use. Each is described in database_registry.yaml.
storage:
  databases:
    - readings

# Answers never act on the building unless a driver is set here.
actuation:
  driver: none
  points_writable: []
```
{% endraw %}

</details>

<details markdown="1"><summary>A first version of <code>*.ttl</code></summary>

{% raw %}
```turtle
# A small model that shows everything OntoSage reads. Change the names and add your own.
# The Model from tables page makes a file like this from a list of rooms and a list of sensors.

@prefix bldg:  <{NAMESPACE}> .
@prefix brick: <https://brickschema.org/schema/Brick#> .
@prefix ref:   <https://brickschema.org/schema/Brick/ref#> .
@prefix unit:  <http://qudt.org/vocab/unit/> .
@prefix rdfs:  <http://www.w3.org/2000/01/rdf-schema#> .
@prefix ontosage: <http://ontosage.org/capabilities#> .
@prefix hbco:  <http://ontosage.org/hbco#> .

# The building, its floors and its rooms. People ask by the label, so write it as they say it.
bldg:building a brick:Building ; rdfs:label "{NAME}" .
bldg:floor1 a brick:Floor ; rdfs:label "Floor 1" ; brick:isPartOf bldg:building .
bldg:room101 a brick:Conference_Room ; rdfs:label "Room 101" ; brick:isPartOf bldg:floor1 ;
    brick:area [ brick:value 32.5 ; brick:hasUnit unit:M2 ] ;
    hbco:roomCapacity 12 .

# A sensor in a room: what it measures (its class), where it is, its unit, and its readings.
bldg:room101_co2 a brick:CO2_Level_Sensor ; rdfs:label "Room 101 CO2" ;
    brick:isPointOf bldg:room101 ;
    brick:hasUnit unit:PPM ;
    ref:hasExternalReference [ a ref:TimeseriesReference ;
        ref:hasTimeseriesId "the-id-in-your-database" ;
        ref:storedAt bldg:readings ] .
```
{% endraw %}

</details>

## Readings

Where the readings of the sensors are kept.

| File | What it gives | Needed | Applies |
|---|---|---|---|
| `database_registry.yaml` | **Stores of readings.** Which database and table the readings are in, and what its columns are called. | for questions about readings | After a restart |
| `database_registry.custom.yaml` | **Stores added in the console.** The connections made on the Databases page. Change them there. |  | After a restart |
| `datasources.yaml` | **Demonstration sources.** Generated readings that can be switched on and off, for trying the system out. |  | After a restart |

<details markdown="1"><summary>A first version of <code>database_registry.yaml</code></summary>

{% raw %}
```yaml
# Where the readings are kept.
#
# The name of each entry is what a sensor says in the model: ref:storedAt bldg:readings
# type:    mysql, postgresql or timescaledb
# schema:  narrow = one row for each reading (sensor id, time, value)
#          wide   = one column for each sensor, named by the sensor's id; leave out columns:
# columns: what your table calls the three
# Times are read as UTC. Passwords stay in the settings (.env): write their names as ${NAME}.

databases:
  readings:
    type: mysql
    host: ${MYSQL_HOST:-host.docker.internal}
    port: ${MYSQL_PORT:-3306}
    database: ${MYSQL_DATABASE:-{ID}}
    user: ${MYSQL_USER:-ontosage}
    password: ${MYSQL_PASSWORD}
    table: sensor_readings
    schema: narrow
    columns:
      uuid: uuid
      timestamp: datetime
      value: value
```
{% endraw %}

</details>

## Records and documents

Registers, manuals and policies.

| File | What it gives | Needed | Applies |
|---|---|---|---|
| `documents/*.md` | **Record or document.** A register (a table with a heading that says what it is) or a page of text. The Records page writes registers. |  | In about a minute |
| `documents/*.txt` | **Document.** Text that questions can be answered from. |  | In about a minute |
| `documents/*.pdf` | **Document.** Manuals and policies. A scanned PDF without text in it cannot be read. |  | In about a minute |

<details markdown="1"><summary>A first version of <code>documents/*.md</code></summary>

{% raw %}
```markdown
# Title of this page, as people would ask for it

## What it covers

Write in full sentences. Questions are answered from this text, so say who, where, when and how to
get in touch.

## Who to ask

The help desk, on extension 0000 or at helpdesk@example.org.
```
{% endraw %}

</details>

## Floor plans

One drawing for each floor.

| File | What it gives | Needed | Applies |
|---|---|---|---|
| `* floor *.pdf` | **Floor plan (PDF).** The drawing shown in answers, and the names of its rooms. |  | At once |
| `* floor *.dwg` | **Floor plan (CAD).** Areas, neighbours and routes, measured on the drawing. |  | At once |
| `* floor *.dxf` | **Floor plan (CAD).** Areas, neighbours and routes, measured on the drawing. |  | At once |

## Words and limits

The building's own words for things, and the limits it judges readings by.

| File | What it gives | Needed | Applies |
|---|---|---|---|
| `concepts.ttl` | **Your own words.** Local names and everyday words, so that "the Hub" finds the canteen. |  | At once |
| `recipes.yaml` | **Limits and targets.** The limits a reading is judged by in this building, where they differ from the usual ones. |  | At once |
| `goals.yaml` | **Goals.** How a broad request ("make it greener") is broken into questions. |  | After a restart |
| `intents.yaml` | **Kinds of question.** Kinds of question that only this building has. Seldom needed. |  | After a restart |
| `evidence_policy.yaml` | **How evidence is judged.** How strict the checks on evidence are. Seldom needed. |  | After a restart |
| `saturation_modalities.yaml` | **Quantities measured.** The quantities this building's sensors measure, with their bands and words. |  | After a restart |

<details markdown="1"><summary>A first version of <code>concepts.ttl</code></summary>

{% raw %}
```turtle
# The building's own words for things.
#
# Copy the example for each word people here use and the system does not know. Take the # away from
# the start of its lines. "layTerm" is what people say; "mapsToBrickClass" is the kind of sensor.

@prefix bldg: <{NAMESPACE}> .
@prefix hbco: <http://ontosage.org/hbco#> .
@prefix brick: <https://brickschema.org/schema/Brick#> .
@prefix skos: <http://www.w3.org/2004/02/skos/core#> .

hbco:local_stuffiness a hbco:Concept ;
    skos:prefLabel "local word for stale air"@en ;
    hbco:layTerm "muggy in here", "no air" ;
    hbco:mapsToBrickClass brick:CO2_Level_Sensor .
```
{% endraw %}

</details>

<details markdown="1"><summary>A first version of <code>recipes.yaml</code></summary>

{% raw %}
```yaml
# The limits readings are judged by in this building.
#
# Only write what differs from the usual limits. Each entry has the name of the usual one, and
# replaces it. The usual ones are listed on the Files page of the documentation.

recipes:
  co2_threshold:
    kind: threshold
    description: CO2 in rooms, by this building's own limits.
    params:
      co2_ppm_comfort_max: 800
      co2_ppm_alert: 1000
      co2_ppm_critical: 1500
      unit: ppm
    brick_class: brick:CO2_Level_Sensor

  noise_threshold:
    kind: threshold
    description: Noise in rooms, by this building's own limits.
    params:
      noise_db_acceptable: 45
      noise_db_loud: 65
      unit: dBA
    brick_class: brick:Sound_Sensor
```
{% endraw %}

</details>

## Alerts and outside data

What is watched, who is told, and data that comes from other services.

| File | What it gives | Needed | Applies |
|---|---|---|---|
| `rules.yaml` | **Alerts.** A limit to watch, for how long it must be crossed, and what is then said. |  | At once |
| `channels.yaml` | **Who is told.** Where alerts are sent, such as a web address of your own system. |  | At once |
| `feeds.yaml` | **Outside data.** Data read from another service or from a file that is replaced from time to time, such as the weather. |  | After a restart |
| `*.csv` | **Table read as outside data.** A list that an entry under Outside data names, such as a timetable that is replaced each term. |  | After a restart |
| `role_datasource_access.yaml` | **Which role may use which source.** Set on the Users and Access page. Change it there. |  | At once |

<details markdown="1"><summary>A first version of <code>rules.yaml</code></summary>

{% raw %}
```yaml
# What is watched, and what is said when a limit is crossed.
#
# concept:       an everyday word ("stuffy", "humidity"); or sensor_uuid: with one sensor's id
# scope:         all = every sensor of that kind; first_reporting = one of them
# floor, space:  only that floor or room; leave them out for the whole building
# duration_min:  how long the limit has to be crossed before anyone is told
# enabled:       set it to true when the rule is as you want it
#
# A rule is told at most once in 30 minutes for each sensor. Who is told is in channels.yaml.

rules:
  - id: co2_too_high
    name: CO2 too high in a room
    enabled: false
    trigger:
      concept: "stuffy"
      scope: all
      op: ">"
      threshold: 1200
      duration_min: 15
    action:
      type: notify
      severity: warning
      message: "CO2 is {value:.0f} ppm. It has been above {threshold:.0f} ppm for {duration_min} minutes."
```
{% endraw %}

</details>

<details markdown="1"><summary>A first version of <code>channels.yaml</code></summary>

{% raw %}
```yaml
# Where alerts are sent. The service's own log always has them.
#
# webhook: posted to a web address of yours, such as a chat channel or a help desk.
# A password or token is never written here: auth_header_env gives the name of a line in the
# settings (.env) that holds it.

channels:
  - id: help_desk
    type: webhook
    enabled: false
    url: "https://example.org/notify"
    # auth_header_env: HELP_DESK_TOKEN
```
{% endraw %}

</details>

<details markdown="1"><summary>A first version of <code>feeds.yaml</code></summary>

{% raw %}
```yaml
# Data read from outside the building's own database, over and over.
#
# rest_poll:  a web address that answers in JSON; field_map says which part of it is the value
# csv_drop:   a file that something else replaces; path is inside this building's folder
# A password or key is never written here: auth_env gives the name of a line in the settings (.env).

feeds:
  - id: outside_temperature
    type: rest_poll
    enabled: false
    url: "https://api.example.org/weather/latest"
    # auth_env: WEATHER_API_KEY
    interval_s: 900
    field_map:
      current.temperature: value
    brick_class: "brick:Outside_Air_Temperature_Sensor"
    location: "bldg:building"
    unit: degC
    storage: "bldg:readings"
```
{% endraw %}

</details>

## The three lists that make a model

The console's **Model from lists** page turns three lists into the building's model, so that nobody has to
write Brick by hand. Download the form as an Excel file, fill it in, and send it back; or send three
`.csv` files. A list that you do not send stays as it is. A star marks a column that every line needs.

### Rooms

| Column | What to write |
|---|---|
| `room` ★ | What people call it: 3.08, Main hall. |
| `floor` ★ | The floor it is on: 3, Ground floor. |
| `type` | What it is used as: office, meeting room, toilet, plant room. |
| `area_m2` | Its floor area in square metres. |
| `seats` | How many people it is meant for. |
| `also_called` | Another name people use for it. |

### Equipment

| Column | What to write |
|---|---|
| `equipment` ★ | Its name: AHU 1, Main electricity meter. |
| `type` ★ | What it is: air handling unit, lift, water meter. |
| `where` | The room or floor it stands in. |
| `serves` | The rooms, floors or equipment it serves, with a comma between them. For a meter, what it meters. 'building' for all of it. |

### Sensors

| Column | What to write |
|---|---|
| `sensor` ★ | Its name: Room 3.08 CO2. |
| `measures` ★ | What it measures: temperature, CO2, electricity. |
| `where` ★ | The room, floor or equipment it belongs to, or 'building'. |
| `unit` | What it reads in, such as °C, ppm or kWh. Empty: the usual unit. |
| `reading_id` ★ | Its id in the database with the readings. |
| `store` | The name of that database in the console. Empty: the only one. |
