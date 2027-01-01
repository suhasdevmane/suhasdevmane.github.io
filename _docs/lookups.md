---
title: Looking Things Up
description: "How the model answers by looking things up in the building's own data: the 26 lookups, the checks on its answer, and the settings that turn it on."
layout: post
category: docs
permalink: /docs/lookups/
date: 2026-12-30
mermaid: true
---

OntoSage has two ways of answering, and they work together.

- **Looking things up.** The language model is given a fixed set of lookups over this building's
  model, records, readings and documents. It chooses which to make, reads the results and writes the
  answer. This is how a building made with `scripts/new_building.py` answers.
- **Lanes.** The question is classified, ordered rules correct the classification, and one of about
  twenty pipelines answers it. Every question still has a lane, and the lane answers whenever the
  lookups do not. The lanes are described in [Answer Lanes]({{ '/docs/answer-lanes/' | relative_url }}).

The three buildings in the repository answer this way too when `scripts/use_building.py` makes their
`.env` file. The defaults in `.env.example` leave it off, because that is the configuration the 2026
study measured. The [settings](#turn-it-on-for-a-building) are at the end of this page.

## What happens to a question

```mermaid
%% caption: A question with lookups on. The gates come first, and the lane is still there when the lookups give no answer that passes the checks.
flowchart TB
    Q(["Question"]):::user --> G{"Named place exists?<br/>Access and privacy allow it?"}:::check
    G -- no --> N["Says so, with the reason"]:::stop
    G -- yes --> M["The model chooses a lookup"]:::llm
    M --> L[("The program runs it on the<br/>graph, records, readings or documents")]:::store
    L --> M
    M --> C{"Every figure in the answer<br/>is in a lookup's result?"}:::check
    C -- yes --> A(["Answer, with How I know this"]):::answer
    C -- no --> R["The lane for this kind of question"]
    R --> A

    classDef user fill:#f1f5f9,stroke:#475569
    classDef llm fill:#f5f3ff,stroke:#7c3aed
    classDef check fill:#fffbeb,stroke:#d97706
    classDef stop fill:#fef2f2,stroke:#dc2626
    classDef store fill:#ecfdf5,stroke:#059669
    classDef answer fill:#e0f2fe,stroke:#0284c7
```

The model never sees a password or a connection to a database. It fills in the arguments of a lookup (a
place, a quantity, a period) and the program does the reading and the arithmetic: averages, totals,
differences and rankings are worked out in code. One question gets at most six lookups, or up to ten when
the model asks for several at once; after that it has to answer from what it holds.

## The lookups

| Lookup | Answers questions such as |
|---|---|
| **Readings** | |
| `read_now` | "How warm is it in 2.01 now?" |
| `read_period` | "What was the average CO2 on the first floor last week?", "How much electricity did we use in November?" |
| `read_over_time` | "Which day was busiest?", "Is it rising?" |
| `compare` | "Is 2.01 warmer than 2.02?", "Did we use more water this week than last?" |
| `rank_places` | "Which are the three quietest rooms?" |
| `what_is_usual` | "How busy is it on a normal Wednesday?" |
| `compare_with_usual` | "Is that normal for this room?" |
| `find_spikes` | "Were there any sudden rises in CO2?" |
| `do_they_move_together` | "Does noise go up with the number of people?" |
| `what_else_changed` | "Why was it warm yesterday afternoon?" |
| `is_it_running` | "Is the boiler on?" |
| `what_is_measured` | "What do you measure, and since when?" |
| **The building** | |
| `about_this_building` | "How many floors are there?" |
| `find_places` | "What equipment is in the plant room?", "Which rooms does AHU 2 serve?" |
| `find_rooms` | "A quiet room for six that is free at two o'clock" |
| `find_facility_or_topic` | "Where is the nearest toilet?", "How do I report a fault?" |
| **Records and documents** | |
| `find_record` | "When was the fire alarm last tested?" |
| `query_records` | "Which contracts end this year?" |
| `query_tables` | "Which spare parts are below their minimum?" |
| `query_events` | "How many work orders are open?" |
| `what_is_due` | "Is any check overdue?" |
| `what_is_wrong_now` | "Is anything broken at the moment?" |
| `what_changed` | "What happened since Monday?" |
| `search_documents` | "What do the house rules say about visitors?" |
| **Everything** | |
| `search_everything` | A search by meaning over all topics, facilities and records, when the words match no name |
| `what_can_be_done` | "Can you turn the heating down?" |

A lookup over something your building does not have says so. The answer then tells the person what is
missing, and the question appears for the building manager under **Questions & reports**.

## What the answer has to pass

1. **At least one lookup ran.** An answer written without one is not sent. The one exception is a
   question back, such as "Which room do you mean?".
2. **Every figure is in a result.** Each number in the text is compared with what the lookups returned.
   One figure that is in none of them is enough for the answer to be set aside.
3. **Every name was found.** An answer about a place or thing that no lookup found is set aside.
4. **The access rules hold.** The rules are applied inside each lookup, before the model sees anything.
   When a rule refuses a reading, the person is told that and why. The model cannot answer from
   somewhere else instead.

An answer that is set aside is not shown, and the question's lane answers. If the lane has no answer
either, the person is told what was looked for.

These checks make sure that an answer's figures come from the building's data. They do not make sure that
the model chose the right lookup: it can still read the wrong period or the wrong room. That is why every
answer has **How I know this**, which names the source and the time, and why the console has an
**Ask (test)** page for trying the questions your own people ask.

## When an access rule limits how fine readings are

A rule can say that a role sees no value finer than, for example, 15 minutes
([Access rules]({{ '/docs/admin-console/' | relative_url }}#access-rules)). The lookups then give the
nearest thing the rule allows, and say so:

| Asked | Given under a rule of 15-minute values |
|---|---|
| The reading at this moment | The average of the last 15 minutes |
| A reading at a certain minute | The average of a 15-minute period around it |
| An average or total over a day or longer | The same figure as for everybody |
| Hourly or daily values | The same values |

A rule can also ask for a figure to rest on at least a certain number of sensors or rooms. It applies to
counts of people and similar series, so that no one person can be picked out. A room with a single people
counter is then refused, and the answer says that this is the reason.

## What stays with the program

With `ONE_ENGINE_ENABLED`, every question about the building is answered by looking things up, whatever
lane it was classified as. The program itself decides only what is not one:

| A message that | What happens |
|---|---|
| Orders a system to do something ("open the windows") | Declined, or passed to a person for approval, as the building's settings say |
| Reports a fault, a complaint or an idea | Filed as a report, with its number |
| Sets, lists or stops an alert, or a preference such as "my office" | Done, and confirmed |
| Asks for a file, a chart, a floor plan or a forecast | Made by the part that makes them |
| Asks about one person, or about something the role may not see | Refused, with the reason |
| Names a room, floor or machine that the building does not have | Told so |
| Is a greeting or small talk | Answered without a lookup |

Three kinds of question still go to their lane first, because the two ways have not been compared on them:
whether a room is ready for something about to happen in it, when a room was last comfortable, and which of
two records that disagree is right. The other lanes answer when the lookups find nothing that passes the
checks. How this was
tried out before it was switched on is on
[The Models We Tried]({{ '/docs/model-results/' | relative_url }}#one-engine).

## Turn it on for a building

`scripts/new_building.py` writes these values into the `.env` of a new building, and
`scripts/use_building.py` does it for a building of the repository that has no `.env` file yet. For one
that already has it, set them on the console's **Settings** page, save, and restart the orchestrator
from **Services**.

| Setting | Value for a new building | Default | Effect |
|---|---|---|---|
| `AGENT_FIRST_ENABLED` | `true` | `false` | Look things up before the lane is asked. |
| `AGENT_FIRST_EARLY` | `true` | `false` | Start looking while the question is still being classified. |
| `AGENT_FIRST_NO_WAIT` | `true` | `false` | Send an accepted answer without waiting for the classification, when no rule claims the question for another lane. |
| `AGENT_FIRST_TIME_LIMIT_S` | `140` | `90` | Seconds before the lane is asked instead. Keep it below `REQUEST_TIMEOUT_SECS`. |
| `ONE_ENGINE_ENABLED` | `true` | `false` | Every question about the building is looked up, whatever lane it was classified as ([what stays with the program](#what-stays-with-the-program)). |
| `AGENT_FIRST_LANES` | (not set) | twelve lanes | The lanes that are asked after the lookups rather than before. With `ONE_ENGINE_ENABLED` on, the list makes no difference. |
| `AGENT_SEARCH_BY_MEANING` | `true` | `false` | Adds `search_everything`. Its index is built in the background at the first start. |
| `AGENT_FOLLOW_UPS_IN_FULL` | `true` | `false` | Says a short follow-up in full before looking anything up. |
| `AGENT_DRAWS` | `true` | `false` | Charts and downloadable files made from the lookups' own results. |
| `SHOW_LOOKUPS_LIVE` | `true` | `false` | Shows each lookup in the chat while it runs. |
| `USUAL_PLACE_ENABLED` | `true` | `false` | Remembers "my office" for a signed-in person, who can list and remove it. |
| `RECORD_LABEL_SELECTS_REGISTER` | `true` | `false` | A record's own words help to choose its register. |
| `SECOND_ATTEMPT_ENABLED` | (not set) | `false` | Uses the lookups only after a lane has failed to answer. An alternative to `AGENT_FIRST_ENABLED`. |

The model has to support tool calls. `gpt-oss:20b`, which the setup suggests for a computer with a
16 GB graphics card, does, and so does `qwen3.8:27b`, which gave better answers
([results]({{ '/docs/model-results/' | relative_url }})). On the console's **AI & Models** page, **Try it** has the model make a lookup and answer
from it.

## Where it is in the code

| File in `orchestrator/services/agent/` | What it does |
|---|---|
| `toolbox.py` | The lookups, and the access rules around them |
| `loop.py` | The exchange between the model and the lookups, with its limits |
| `first_attempt.py` | Decides whether a question is looked up before its lane |
| `second_attempt.py` | The checks an answer has to pass, and its evidence record |
| `catalogue.py` | Finds places, equipment and facilities in the building's graph |
| `drawn.py` | Charts and files from the results |
| `access_said.py` | The reason for a refusal, in plain words |

In the workflow this is the node `agent_first`, which runs between the dialogue step and the lanes. See
[How OntoSage Answers a Question]({{ '/docs/how-it-answers/' | relative_url }}) for the steps around it.
