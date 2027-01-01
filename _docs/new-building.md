---
title: Set Up a New Building
description: "From four commands to a building that answers questions, with everything after the start done in the browser."
layout: post
category: docs
permalink: /docs/new-building/
date: 2026-07-10
---

This page is for the person who looks after a building and wants people to be able to ask it
questions. You type four commands on the computer that will run OntoSage. Everything after that is
done in the admin console, in a browser: no file has to be written by hand, and no program code
changes.

The example is **Riverside House**, an invented office with three floors. You can follow the page with
your own building, or first try it with the example's files:
[riverside-house.zip]({{ '/assets/files/riverside-house.zip' | relative_url }}). It holds the lists of
its rooms and sensors, two months of readings, two registers, house rules and a drawing. The readings end on
30 December 2026, so ask the example about December 2026 and not about today.

```mermaid
%% caption: The order on this page. The building can answer its first questions after the model; every later part adds a kind of question.
flowchart TB
    C["Four commands<br/>folder, start"] --> S["Sign in<br/>port 3001"]
    S --> M["Model<br/>a Brick file, or<br/>three lists"]:::check
    M --> R[("Readings<br/>exports, or a<br/>database")]:::store
    R --> D["Records, documents<br/>and drawings"]:::store
    D --> H["Opening hours,<br/>access rules, accounts"]:::check
    H --> A(["People ask<br/>port 3000"]):::answer
    A -- "what was not answered<br/>shows what to add next" --> D

    classDef check fill:#fffbeb,stroke:#d97706
    classDef store fill:#ecfdf5,stroke:#059669
    classDef answer fill:#e0f2fe,stroke:#0284c7
```

## What you need

| You need | Notes |
|---|---|
| Docker Desktop, or Docker Engine with Compose v2 | Every part of OntoSage runs in Docker, with the databases it needs. Nothing else has to be installed |
| Python 3.9 or later | For the two commands that make the building's folder. They use nothing but Python itself |
| About 40 GB of free disk space and 16 GB of memory | OntoSage's parts take about 28 GB once unpacked, and most of that is downloaded at the first start. A local language model takes 13 GB more |
| A language model | One of: [Ollama](https://ollama.com) on the same computer with the model `gpt-oss:20b` (a graphics card with 16 GB of memory keeps it fast), an OpenAI key, an Ollama Cloud key, or any service that speaks the OpenAI protocol |

About the building you need only what you have. This is the whole list, in order of use:

| What | In what form | Without it |
|---|---|---|
| Rooms, equipment and sensors | A Brick model (`.ttl`), or three lists in Excel or CSV | Nothing can be answered |
| Readings | Exports in CSV or Excel, or the database that holds them | Questions about temperature, air, energy, people or water get "no readings" |
| Registers | One spreadsheet for each: work orders, checks that are due, contracts, bookings and 37 more | Questions about maintenance, safety checks or bookings get "no such record" |
| Documents | `.md`, `.txt` or `.pdf` with text in it | Questions about policies, house rules and manuals |
| A drawing of each floor | `.dxf` or `.dwg`, with a `.pdf` for the picture | Areas, neighbouring rooms, routes and floor plans |
| Opening hours, and who may see what | Filled in on a page | "Is it open?", and limits on what each role sees |

## 1. Make the building's folder and start

Get OntoSage if you do not have it, and run the four commands in its folder:

```bash
git clone --branch development https://github.com/suhasdevmane/OntoSage.git
cd OntoSage

python scripts/new_building.py riverside --name "Riverside House" --timezone Europe/London
docker compose down
python scripts/use_building.py riverside
docker compose up -d
```

- These pages describe the `development` branch, where the console's building pages are; `main` is an
  earlier version.
- `new_building.py` makes the folder `riverside/`, a settings file with new random passwords, and a
  compose file. If you have a Brick model, add its namespace:
  `--namespace "http://example.org/riverside#"`. It is the address after `@prefix bldg:` in the model.
- `docker compose down` stops the building that is running. On a fresh copy nothing runs yet, and
  this line can be left out.
- `use_building.py` makes the new building the active one. OntoSage serves one building at a time; the
  one before goes back to its own folder with everything it has.
- The first `docker compose up -d` downloads and builds its parts. Allow ten minutes or more. Later starts
  take a minute or two. Files that changed since the last start are read while it already answers, so a new
  drawing or a long register may count a few minutes later.

On macOS and Linux the command may be `python3` instead of `python`.

**The language model.** The new building uses the model that another building on this computer already
uses. If there is none, it uses Ollama on this computer, so run `ollama pull gpt-oss:20b` once. If the
model does not answer, **Get started** says so at the top. To use another, open **AI & Models**, press
**+ Add a model**, then **Try it**, **Save**, **Use this one** and **Restart service**
([step by step]({{ '/docs/language-models/' | relative_url }})).

If OntoSage is running already, the console writes these commands for you: **Get started**, then
**Start another building**.

![The commands for a new building, shown in the console]({{ '/assets/images/screenshots/setup-commands.png' | relative_url }})
*The console fills in the commands for another building.*

## 2. Sign in and open Get started

Open `http://127.0.0.1:3001` and press **Sign in**. The user name is `admin`. The password was made by
`new_building.py` and is the value of `ADMIN_PASSWORD` in the file `.env` in OntoSage's folder. The same
password opens the chat, on port 3000, with the email `admin@ontosage.local`.

**Get started** shows the steps, which of them are done, and what each still needs. It is measured on
the running system, so a step that is ticked works. Come back to it after every step.

![Get started for a building with nothing in it yet]({{ '/assets/images/screenshots/setup-start-empty.png' | relative_url }})
*A new building before anything is added.*

## 3. Add the model

The model says which rooms, equipment and sensors the building has. There are two ways.

**You have a Brick file.** Open **Files** and drop the `.ttl` file on the page. It is read first. A
file that cannot be read, or that is written for another namespace, is refused with the line that is
wrong. More on writing one is in [Write TTL]({{ '/docs/write-ttl/' | relative_url }}).

**You have no Brick file.** Open **Model from lists**:

1. Press **Download the Excel form**. It has a sheet for rooms, one for equipment and one for sensors.
2. Fill it in, one row for each. The kinds are ordinary words, such as *meeting room*, *air handling
   unit* or *CO2*; the page lists the ones it knows. In the column for the name in the building system,
   write each sensor's name as your exports have it. That is how its readings are found later.
3. Choose the file and press **Check**. It says what was understood, or which row and column is
   wrong. Then press **Save**.

![The three lists checked before they are saved]({{ '/assets/images/screenshots/setup-model-check.png' | relative_url }})
*The lists are checked first. Nothing is saved until you press Save.*

The model counts at once. You can already ask *"How many rooms are on the first floor?"* on the page
**Ask (test)**. To change the model later, download the form again: it comes back with your rows in it.

Every column is described in [Files of a building]({{ '/docs/building-files/' | relative_url }}#the-three-lists-that-make-a-model).

## 4. Add the readings

**From exports.** Open **Readings** and choose the files that your building system or loggers
export, in CSV or Excel. They can have one column for each sensor or one row for each reading, with
commas or semicolons, and dates in the usual ways. Choose the timezone of the times in them, and
press **Read the exports**.

![Exports read before they are loaded, with names that no sensor has]({{ '/assets/images/screenshots/setup-readings-check.png' | relative_url }})
*Two names in the exports belong to no sensor in the model. Choose the sensor for each, or leave it out. In the example, `ELEC MAIN kWh` is Main electricity and `GAS MAIN m3` is Main gas.*

Nothing is loaded yet. You see for each file how many sensors and readings were found, from when to
when, and what was left out. If a name belongs to no sensor, choose the sensor it stands for and press
**Look again with these names**. The names are remembered for next time. Then press **Load the
readings**. A reading that is there already is not added twice, so you can send a longer export later.

The readings go into a database that is part of OntoSage. You do not have to set one up.

**From a database.** If the readings are in a database that keeps growing, open **Databases** and press
**Guided setup**. It asks for the address and the account, tests them, and reads the values where they
are; nothing is copied. An account that can only read the table is enough. MySQL, PostgreSQL and TimescaleDB
can be connected this way. See [Data sources]({{ '/docs/data-sources/' | relative_url }}).

## 5. Add records and documents

**Registers.** Open **Records**. Each card is one kind of record: work orders, checks that are due,
contracts, bookings, warranties, cleaning, events and more. Open a card, press **Download as Excel**,
fill it in and send it back. You can also send a list you already have: columns with other names are
matched where their meaning is clear. **Check** says what is wrong in which row, and **Save** keeps it. If
a date can be read two ways, such as 02/12/2026, the page asks whether the day or the month comes first.
A single row can be added or changed on the page.

![A register with its rows]({{ '/assets/images/screenshots/setup-register.png' | relative_url }})
*The register of work orders, filled in from a spreadsheet.*

Start with the ones people ask about most: work orders, checks that are due, and the **Building
function register**. That one is a list of what a building may do by itself, such as "the doors open
when the fire alarm sounds". It comes with the lines to fill in.

**Documents.** Drop house rules, policies, manuals and contact lists on **Files**. Text files,
Markdown and PDF files are read. A scanned PDF has no text in it, and the page says so; save it with
its text, or type the part that matters into a text file.

All columns of all registers are listed in [Registers]({{ '/docs/registers/' | relative_url }}).

## 6. Add a drawing of each floor

Drop the drawings on **Files**. A `.dxf` or `.dwg` gives the area of each room and which rooms are next
to each other; a `.pdf` gives the picture that people see. Send both if you have both. If the name of the
file does not say which floor it is, write the floor in the box beside the drop area.

At the foot of the page, **What the drawings say** shows how many rooms were found and how many of
them have the same name in the model. Rooms with the same name on the drawing and in the model
belong together.

![The files of the building, and what the drawings say]({{ '/assets/images/screenshots/setup-drawings.png' | relative_url }})
*Six rooms were found on the drawing of floor 1, and all of them are in the model.*

## 7. Set opening hours, access and accounts

**Opening hours.** Write the week as you would say it, for example
`Mon-Fri 07:30-18:30; Sat 09:00-13:00`. The page shows how it was understood. Add closures such as
public holidays, for the whole building or for one floor or room. The hours are also used for
questions such as *"What was running out of hours?"*.

![Opening hours and a closure]({{ '/assets/images/screenshots/setup-opening-hours.png' | relative_url }})
*The week and a closure, as they were understood.*

**Access rules.** A rule says, for one role, how many sensors or rooms a figure has to cover, and how
fine a reading may be. For example, an occupant can be given averages over at least three sensors, so
that nobody can follow a single desk. Rules are checked in every answer once you switch them on at the
top of the page. Without a rule of its own, a role follows the rule for **Everyone**.

**Accounts.** Open **Users & Access** and press **+ Add user** for each person or group. Give the
email they will sign in to the chat with, a first password, and one of the roles *admin*, *facility
manager*, *analyst*, *operator*, *occupant* and *read only*. One account serves the chat and this console:
a new password works in both, and a deleted account can use neither. People cannot sign up by
themselves.

![Adding an account]({{ '/assets/images/screenshots/setup-user.png' | relative_url }})
*The email is what the person types to sign in to the chat.*

## 8. Ask, and see what is missing

Ask a few questions on **Ask (test)**. For the example, try *"How much electricity did the building use in
November 2026?"* (10,457.9 kWh), *"Which room had the highest CO2 between 14 and 20 December 2026?"* (Room 2.02)
or *"Which checks are overdue?"*. Under each answer, **How I know this** names the sensors, the
records or the documents it was read from. Check some answers against what you know of the building
before you invite other people.

![A question and its answer in the console]({{ '/assets/images/screenshots/setup-ask.png' | relative_url }})
*A question asked in the console, with where the answer came from.*

Then give people the address of the chat, port 3000 of this computer. How to ask is described in
[Use OntoSage]({{ '/docs/using-ontosage/' | relative_url }}). To let people reach it from other
computers, read [Security & RBAC]({{ '/docs/security-rbac/' | relative_url }}) first: by default,
every part answers only on the computer it runs on.

After a week, open **Questions & reports**. It lists what people asked and did not get, why, and the page
where the missing part can be added. It does not show who asked. The faults and ideas that people
reported in the chat are on the same page, and you can set each to *in progress* or *resolved*.

Some answers belong in no file: whether there is a prayer room, where lost property goes. Open **Ontology**,
press **+ Add one**, and write the answer with the words people use to ask for it. It counts at once, and
**Change** opens it again.

![A written answer]({{ '/assets/images/screenshots/setup-written-answer.png' | relative_url }})
*An answer written by the manager, with the words that lead to it.*

![Get started when every step is done]({{ '/assets/images/screenshots/setup-done.png' | relative_url }})
*Riverside House with its steps done. Below them, the page says what the building can answer now.*

## Changing something later

| To change | Do this | When it counts |
|---|---|---|
| Rooms, equipment, sensors | Send the lists or the `.ttl` again | At once |
| A register, a document, a drawing | Send it again, or change a row on the page | At once; the text of a document after about a minute |
| Opening hours, closures, access rules | Change them on their page | At once |
| Name, namespace, `building.yaml`, a setting | Save, then press **Restart service** when the console asks | After the restart, about a minute or two |

Every file is checked before it is used, and the version before is kept. On **Files**, open a file to
see its earlier versions and put one back; removed files are under **Taken away**.

## Keep a copy, or move to another computer

On **Get started**, **Download this building's folder** gives a `.zip` of the model, the documents, the
drawings and the settings. Passwords are not in it. The readings are in the database; keep your exports, or
back up the folder `volumes/riverside/` while OntoSage is stopped.

On the other computer, run the four commands with the same short name and the same namespace, then drop
the `.zip` on **Files** and press **Restart service** when the page asks for it. The model, the registers,
the documents, the drawings, the opening hours, the access rules and the written answers are back. Then load
the exports again on **Readings**, and make the accounts again on **Users & Access**: neither is in the
`.zip`.

## Go back to another building

```bash
docker compose down
python scripts/use_building.py bldg1
docker compose up -d
```

Riverside House waits in its own folder until you take it out again. `use_building.py` stops before it
changes anything if a building is still running or if a file is missing.

## When something does not work

| What you see | What to do |
|---|---|
| **Get started** says that no question can be answered | The language model does not answer. The reason is beside it; choose another on **AI & Models** |
| `docker compose up -d` stops with "port is already allocated" | Another program, or another building, uses that port. Stop it and run the command again |
| The console opens, and signing in fails | The password is in `.env` after `ADMIN_PASSWORD=`. Right after the first start the system needs a few minutes before it accepts anyone |
| A file is refused | The reason and the line are on the page. The file before it is still in use |
| **Get started** says that sensors have no readings | On **Readings**, look at the names that could not be placed. The sensor's name in the model has to be the one in the export |
| A room on the drawing is not found in the model | Give it the same name in both. *1.01* and *Room 1.01* are taken as the same |
| Answers take very long | The language model is too large for the graphics card, or runs without one. Choose another on **AI & Models** |
| An answer is not what the building has | Open **How I know this** under it. It names the sensor or record that was read |

## See also

- [Use OntoSage]({{ '/docs/using-ontosage/' | relative_url }}): how to ask, for the people in the building.
- [Admin console]({{ '/docs/admin-console/' | relative_url }}): every page of the console.
- [Files of a building]({{ '/docs/building-files/' | relative_url }}): every file, what it may contain, and an example of each.
- [Registers]({{ '/docs/registers/' | relative_url }}): the columns of every register.
- [Use your own building]({{ '/docs/your-own-building/' | relative_url }}): the same work done in files instead of the browser.
