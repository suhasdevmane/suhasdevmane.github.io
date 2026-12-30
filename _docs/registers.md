---
title: Registers
description: "The 41 kinds of record a building can keep, and what to write in each column."
layout: post
category: docs
permalink: /docs/registers/
date: 2026-07-12
---

<!-- Made by scripts/files_reference.py in the OntoSage repository. Change it there. -->

A register is a table with one kind of record in it: contracts, work orders, bookings, checks that are
due. Once a register is filled in, people can ask about its rows, count them and compare them, and each
answer names the register it came from.

## How to fill one in

1. Open **Records** in the [admin console]({{ '/docs/admin-console/' | relative_url }}) and choose the register.
2. Download the form as Excel, or use a spreadsheet of your own with the same column names.
3. Send it back with **Check** to see what would be read, then **Save**. A cell that cannot be used is
   named, with what it should hold.

You can also add or change one row on the page itself, with no spreadsheet.

- The **first column names a row**. A row that is sent again under the same name takes the place of the
  old one.
- **Dates** can be written as 2027-03-31 or as 31/03/2027. When every date in the file could be read
  either way, such as 04/05/2027, the page asks which one you mean.
- A column that asks for a **place** takes the name or number that the room or floor has in the building's
  model, so that "which jobs are open on floor 2?" can be answered.
- Write **roles, not people's names**: "Facilities Manager", not who that is at present. Answers are read by
  everybody who may see the register.
- Leave a cell **empty** when you do not know. An empty cell is said to be not recorded; it is never guessed.

A star marks a column that every row needs. The 41 registers are listed below in alphabetical order.

## Access permission register

| Column | What to write |
|---|---|
| `group` ★ | The group of people the permission is for. |
| `name` ★ | What people call it. |
| `opening` ★ | The door or gate, by its name. |
| `role_template` ★ | The role in the access control system that gives it. |
| `inherits_from` | The group whose permissions this one takes over. |
| `time_profile` ★ | The hours in which it works, such as Weekdays 07:00-19:00. |
| `override` | Who can open it at other times, and how. |
| `approval_route` | Who has to agree before somebody gets it. |
| `valid_from` | A date, as 2027-03-31. |
| `valid_to` | A date, as 2027-03-31. |
| `status` ★ | One of *Active*, *Suspended*, *Exception*, *Withdrawn*. |
| `owner` | Who is responsible for it, as a role and not a person's name. |
| `note` | Anything else that somebody should know. |

## Accessible route register

| Column | What to write |
|---|---|
| `route` ★ | The name of the route. |
| `name` ★ | What people call it. |
| `from_point` ★ | Where the route starts. |
| `to_point` ★ | Where the route ends. |
| `entrance` ★ | Which entrance to use. |
| `step_free` ★ | Yes or No. |
| `seated_rests` | A whole number. |
| `door_type` ★ | One of *Automatic*, *Assisted*, *Manual*. |
| `lift` | The lift the route uses, by its name. |
| `lift_status` | One of *In service*, *Out of service*. |
| `distance_m` | A whole number. |
| `allow_minutes` | A whole number. |
| `sensory` | One of *Quiet*, *Moderate*, *Busy*. |
| `assistance_contact` | Whom to ask for help on the way, as a role or a desk. |
| `surveyed_on` ★ | A date, as 2027-03-31. |
| `surveyed_by` ★ | Who walked it and wrote this down, as a role. |
| `status` ★ | One of *Open*, *Restricted*, *Closed*. |
| `note` | Anything else that somebody should know. |

## Approval and evidence register

| Column | What to write |
|---|---|
| `approval` ★ | What was approved. |
| `subject` ★ | What it is about. |
| `subject_kind` ★ | What sort of thing that is, such as a design, a budget or a change. |
| `decision` ★ | One of *Approved*, *Conditional*, *Refused*, *Withdrawn*, *Pending*. |
| `approved_by_role` ★ | Who approved it, as a role. |
| `authority` ★ | Whose decision or rule it is. |
| `approved_on` | A date, as 2027-03-31. |
| `valid_until` | A date, as 2027-03-31. |
| `reference` | The number it has in your own system, used once. |
| `evidence_type` | What the proof is, such as minutes, a letter or a certificate. |
| `evidence_ref` | Where the proof is, such as a certificate number or a file name. |
| `evidence_date` | A date, as 2027-03-31. |
| `accountable_role` ★ | Who answers for it, as a role and not a person's name. |
| `review_due` | A date, as 2027-03-31. |
| `conditions` | What has to be kept to for the approval to hold. |
| `status` ★ | One of *Current*, *Due review*, *Expired*, *No evidence*. |

## Asset condition surveys

| Column | What to write |
|---|---|
| `reference` ★ | The number it has in your own system, used once. |
| `asset` ★ | The equipment, by its name in the building's model. |
| `surveyed` ★ | A date, as 2027-03-31. |
| `grade` ★ | One of *A*, *B*, *C*, *D*. |
| `remaining_life_years` ★ | A number, without its unit. |
| `surveyor` | Who looked at it, as a role or a company. |
| `note` | Anything else that somebody should know. |

## Asset engineering profile register

| Column | What to write |
|---|---|
| `code` ★ | A short name of your own for this row, used once. HVAC-014, for example. |
| `name` ★ | What people call it. |
| `location` ★ | The room it is in, by its number or name in the building's model. |
| `floor` | The floor it is on. |
| `design_duty` ★ | What it was designed to deliver, with its unit, such as 2.4 m3/s. |
| `commissioned_duty` | What it delivered when it was handed over, with its unit. |
| `observed_duty` | What it delivers now, with its unit. |
| `duty_evidence` | Where these figures come from, such as a commissioning sheet. |
| `isolation_point` ★ | Where it is switched or shut off. |
| `isolation_proven_on` | A date, as 2027-03-31. |
| `downstream` ★ | What stops when it stops. |
| `tag_drawings` | Its name on the drawings. |
| `tag_bms` | Its name in the building management system. |
| `tag_maintenance` | Its name in the maintenance system. |
| `parent_asset` | The equipment it is a part of. |
| `engineering_system` ★ | The system it is part of, such as Ventilation or Cold water. |
| `serves_area` ★ | The room or floor it serves. |
| `location_verified_on` | A date, as 2027-03-31. |
| `criticality` ★ | How much depends on it, such as High, Medium or Low. |
| `replaceability` ★ | How hard it is to replace, and how long that takes. |
| `value_band` | What it is worth, roughly, such as 10-50k. |
| `last_visited` | A date, as 2027-03-31. |
| `inspection_interval_days` ★ | A whole number. |
| `services_in_void` | Pipes, ducts and cables hidden around it. |
| `status` ★ | One of *Active*, *Degraded*, *Out of service*. |
| `note` | Anything else that somebody should know. |

## Building cost line register

| Column | What to write |
|---|---|
| `line` ★ | The name of the budget line. |
| `description` ★ | What it is, in one line. |
| `cost_centre` ★ | The code it is booked to. |
| `category` ★ | One of *Planned*, *Reactive*, *Statutory*, *Contract-fixed*, *Demand-led*. |
| `period` ★ | The time it is for, such as 2026-27 or March 2027. |
| `budget` ★ | A number, without its unit. |
| `actual` ★ | A number, without its unit. |
| `committed` | A number, without its unit. |
| `accrued` | A number, without its unit. |
| `variance_cause` | Why more or less was spent than planned. |
| `supplier` | The company it comes from. |
| `coding_check` | Yes or No. |
| `status` ★ | One of *Open*, *Closed*, *Query*. |
| `owner` | Who is responsible for it, as a role and not a person's name. |

## Building function register

| Column | What to write |
|---|---|
| `code` ★ | A short name of your own for this row, used once. HVAC-014, for example. |
| `function` ★ | What it does, in one line. |
| `system` ★ | The system it is part of, such as Heating or Access control. |
| `in_place` ★ | One of *Yes*, *Partly*, *No*. |
| `how_it_works` ★ | What happens, in a sentence or two, as you would tell a visitor. |
| `acts` | One of *By itself*, *On a schedule*, *By a person*. |
| `acts_when` | What sets it off, such as a time, a reading or an alarm. |
| `controlled_by` | The system or the person that decides. |
| `limit` | What it cannot do, or up to where it works. |
| `asked_as` | The words people use when they ask about it. |
| `reference` | The number it has in your own system, used once. |
| `owner` ★ | Who is responsible for it, as a role and not a person's name. |
| `note` | Anything else that somebody should know. |

## Circulation time register

| Column | What to write |
|---|---|
| `code` ★ | A short name of your own for this row, used once. HVAC-014, for example. |
| `route` ★ | The name of the route. |
| `from_floor` ★ | The floor it starts on. |
| `to_floor` ★ | The floor it ends on. |
| `walking_minutes` ★ | A number, without its unit. |
| `step_free_minutes` ★ | A number, without its unit. |
| `depends_on_lift` ★ | Yes or No. |
| `vertical_route` | The stair or lift that is used. |
| `status` ★ | One of *Active*, *Degraded*. |
| `note` | Anything else that somebody should know. |

## Cleaning task register

| Column | What to write |
|---|---|
| `task` ★ | What is to be done. |
| `zone` ★ | The part of the building. |
| `area` ★ | The room it is in, by its number or name in the building's model. |
| `standard` ★ | The rule or standard it follows, such as BS 5839-1. |
| `frequency` ★ | How often, such as Weekly or Every 6 months. |
| `shift` ★ | The time of day it belongs to, such as Morning or Night. |
| `ready_by` | The time it has to be done by. |
| `minutes` | A whole number. |
| `last_done` | A date, as 2027-03-31. |
| `next_due` | A date, as 2027-03-31. |
| `status` ★ | One of *Scheduled*, *Added*, *Handed over*, *Suspended*, *Done*. |
| `owner` | Who is responsible for it, as a role and not a person's name. |
| `note` | Anything else that somebody should know. |

## Competency and authorisation requirements

| Column | What to write |
|---|---|
| `reference` ★ | The number it has in your own system, used once. |
| `area` ★ | The room it is in, by its number or name in the building's model. |
| `requirement` ★ | The training or certificate that is needed. |
| `applies_to_role` ★ | Who needs it, as a role. |
| `valid_for_months` | A whole number. |
| `authority` | Whose decision or rule it is. |
| `effective_from` ★ | A date, as 2027-03-31. |

## Department directory

| Column | What to write |
|---|---|
| `code` ★ | A short name of your own for this row, used once. HVAC-014, for example. |
| `name` ★ | What people call it. |
| `function` ★ | What it does, in one line. |
| `scope` ★ | What it covers. |
| `based_at` | The room it is in, by its number or name in the building's model. |
| `coverage_hours` ★ | When somebody is there, such as Mon-Fri 08:00-17:00. |
| `request_channel` ★ | How to ask them, such as a form, a phone number or an address. |
| `out_of_hours` | Whom to ask at other times. |
| `responds_within_hours` ★ | A number, without its unit. |
| `escalates_to` ★ | Who takes over when they cannot solve it. |
| `accountable_role` ★ | Who answers for it, as a role and not a person's name. |
| `contact_email` | The team's address, not a person's. |
| `contact_phone` | The team's number, not a person's. |
| `status` ★ | One of *Active*, *Reduced*, *Suspended*. |
| `note` | Anything else that somebody should know. |

## Door and shutter hardware register

| Column | What to write |
|---|---|
| `opening` ★ | The door or gate, by its name. |
| `name` ★ | What people call it. |
| `kind` ★ | What sort it is, in a word or two. |
| `location` ★ | The room it is in, by its number or name in the building's model. |
| `floor` | The floor it is on. |
| `power_loss_state` ★ | What the door does without power, such as Unlocked or Stays locked. |
| `hold_open` | What holds it open, if anything does. |
| `release` | What lets it go or opens it in an alarm. |
| `commanded_by` | The system that controls it. |
| `last_tested` | A date, as 2027-03-31. |
| `next_due` | A date, as 2027-03-31. |
| `evidence_ref` | Where the proof is, such as a certificate number or a file name. |
| `status` ★ | One of *Active*, *Defective*, *Overdue*. |
| `owner` | Who is responsible for it, as a role and not a person's name. |
| `note` | Anything else that somebody should know. |

## Emergency coordination function register

| Column | What to write |
|---|---|
| `function` ★ | What it does, in one line. |
| `name` ★ | What people call it. |
| `accountable_role` ★ | Who answers for it, as a role and not a person's name. |
| `operational_period` ★ | When it is staffed or running. |
| `primary_system` ★ | What is used normally. |
| `system_state` ★ | One of *Ready*, *Degraded*, *Unavailable*. |
| `fallback` | What is used when that fails. |
| `activation_criterion` ★ | When to go over to the fallback. |
| `criterion_state` ★ | One of *Met*, *Not met*, *Conflicting*, *Unknown*. |
| `evidence_ref` | Where the proof is, such as a certificate number or a file name. |
| `decision_needed` ★ | Yes or No. |
| `status` ★ | One of *Confirmed*, *Provisional*, *Unfilled*. |
| `note` | Anything else that somebody should know. |

## Evacuation provision register

| Column | What to write |
|---|---|
| `code` ★ | A short name of your own for this row, used once. HVAC-014, for example. |
| `name` ★ | What people call it. |
| `kind` ★ | What sort it is, in a word or two. |
| `location` ★ | The room it is in, by its number or name in the building's model. |
| `floor` | The floor it is on. |
| `state` ★ | Its state now, such as In place or Out of use. |
| `last_checked` | A date, as 2027-03-31. |
| `review_due` ★ | A date, as 2027-03-31. |
| `owner` ★ | Who is responsible for it, as a role and not a person's name. |
| `status` ★ | One of *Active*, *Defective*, *Overdue*. |
| `note` | Anything else that somebody should know. |

## Event activity register

| Column | What to write |
|---|---|
| `activity` ★ | What takes place. |
| `event` ★ | The name of the event. |
| `title` ★ | What it is called. |
| `sequence` ★ | A whole number. |
| `starts` ★ | When it starts, as 2027-03-31T18:00. |
| `minutes` ★ | A whole number. |
| `location` ★ | The room it is in, by its number or name in the building's model. |
| `companion` | Whether a visitor may bring somebody, and how many. |
| `optional` ★ | Yes or No. |
| `access_note` | What a visitor with a disability should know about getting there. |
| `status` ★ | One of *Scheduled*, *Full*, *Cancelled*. |
| `owner` | Who is responsible for it, as a role and not a person's name. |

## Fire safety asset register

| Column | What to write |
|---|---|
| `code` ★ | A short name of your own for this row, used once. HVAC-014, for example. |
| `name` ★ | What people call it. |
| `kind` ★ | What sort it is, in a word or two. |
| `location` ★ | The room it is in, by its number or name in the building's model. |
| `floor` | The floor it is on. |
| `standard` ★ | The rule or standard it follows, such as BS 5839-1. |
| `last_tested_on` | A date, as 2027-03-31. |
| `next_test_due` ★ | A date, as 2027-03-31. |
| `evidence_ref` | Where the proof is, such as a certificate number or a file name. |
| `open_defect` | What is wrong with it now, if anything is. |
| `owner` ★ | Who is responsible for it, as a role and not a person's name. |
| `status` ★ | One of *Active*, *Defective*, *Unevidenced*, *Overdue*. |
| `note` | Anything else that somebody should know. |

## Hazard control register

| Column | What to write |
|---|---|
| `code` ★ | A short name of your own for this row, used once. HVAC-014, for example. |
| `hazard` ★ | What could cause harm. |
| `kind` ★ | What sort it is, in a word or two. |
| `location` ★ | The room it is in, by its number or name in the building's model. |
| `control` ★ | What is done to keep people safe. |
| `condition` | When it applies. |
| `regime` ★ | The rules it falls under, such as COSHH or LOLER. |
| `last_tested_on` | A date, as 2027-03-31. |
| `next_test_due` ★ | A date, as 2027-03-31. |
| `evidence_ref` | Where the proof is, such as a certificate number or a file name. |
| `owner` ★ | Who is responsible for it, as a role and not a person's name. |
| `status` ★ | One of *Active*, *Overdue*, *Defective*. |
| `note` | Anything else that somebody should know. |

## Incident and near-miss register

| Column | What to write |
|---|---|
| `ref` ★ | The number it has in your own system, used once. |
| `summary` ★ | What happened, in one line and without names. |
| `occurred_on` ★ | A date, as 2027-03-31. |
| `location` ★ | The room it is in, by its number or name in the building's model. |
| `category` ★ | The group it belongs to, such as Heating or Cleaning. |
| `severity` ★ | How bad it was. |
| `potential_severity` ★ | How bad it could have been. |
| `immediate_action` ★ | What was done at once. |
| `investigation_finding` | What the cause was found to be. |
| `reportable` ★ | Yes or No. |
| `actions_outstanding` | What still has to be done. |
| `reported_by_role` | Who reported it, as a role and not a person's name. |
| `owner` ★ | Who is responsible for it, as a role and not a person's name. |
| `closed_on` | A date, as 2027-03-31. |
| `status` ★ | One of *Open*, *Closed*, *Monitoring*. |
| `note` | Anything else that somebody should know. |

## Maintenance work order register

| Column | What to write |
|---|---|
| `ref` ★ | The number it has in your own system, used once. |
| `task` ★ | What is to be done. |
| `asset_code` ★ | The equipment's number in your own system. |
| `asset_name` ★ | The equipment or the room the job is on, by its name in the building's model. |
| `raised_on` ★ | A date, as 2027-03-31. |
| `category` ★ | The group it belongs to, such as Heating or Cleaning. |
| `trade` ★ | Who does this kind of work, such as Electrician or Plumber. |
| `hours` | A number, without its unit. |
| `priority` ★ | How urgent it is, in the words your team uses. |
| `completed_on` | A date, as 2027-03-31. |
| `status` ★ | One of *Open*, *In progress*, *Completed*. |
| `note` | Anything else that somebody should know. |

## Manufacturer / installer warranties

| Column | What to write |
|---|---|
| `reference` ★ | The number it has in your own system, used once. |
| `asset` ★ | The equipment, by its name in the building's model. |
| `provider` ★ | The company or team that does it. |
| `start` ★ | A date, as 2027-03-31. |
| `end` ★ | A date, as 2027-03-31. |
| `status` ★ | One of *Active*, *Expired*, *Void*. |

## Operating regime register

| Column | What to write |
|---|---|
| `code` ★ | A short name of your own for this row, used once. HVAC-014, for example. |
| `system` ★ | The system it is part of, such as Heating or Access control. |
| `scope` ★ | What it covers. |
| `occupied_setpoint` ★ | The temperature that is aimed at while people are in, with its unit. |
| `unoccupied_setpoint` | The temperature that is aimed at while it is empty, with its unit. |
| `operating_window` ★ | The hours it runs, such as Mon-Fri 06:00-19:00. |
| `seasonal_changeover` | When it goes from heating to cooling and back. |
| `approved_exception` | Where or when something else was agreed. |
| `owner` ★ | Who is responsible for it, as a role and not a person's name. |
| `status` ★ | One of *Active*, *Overridden*, *Under review*. |
| `note` | Anything else that somebody should know. |

## Patrol checkpoint register

| Column | What to write |
|---|---|
| `checkpoint` ★ | The place on the round, by its name. |
| `name` ★ | What people call it. |
| `circuit` ★ | The round it belongs to. |
| `sequence` | A whole number. |
| `location` ★ | The room it is in, by its number or name in the building's model. |
| `shift` ★ | The time of day it belongs to, such as Morning or Night. |
| `frequency` ★ | How often, such as Weekly or Every 6 months. |
| `last_verified` | A date and time, as 2027-03-31T09:00. |
| `due` | A date and time, as 2027-03-31T09:00. |
| `walk_minutes` | A whole number. |
| `qualification` | What the person on the round has to have. |
| `status` ★ | One of *Current*, *Due*, *Overdue*, *Unverifiable*. |
| `exception` | What was found out of order. |
| `owner` | Who is responsible for it, as a role and not a person's name. |

## Permit-to-work register

| Column | What to write |
|---|---|
| `permit` ★ | The number of the permit. |
| `type` ★ | What sort it is, in a word or two. |
| `date` ★ | A date, as 2027-03-31. |
| `expires` | A date, as 2027-03-31. |
| `area` | The room it is in, by its number or name in the building's model. |
| `status` ★ | One of *Open*, *Closed*, *Suspended*. |
| `contractor` | The company that does the work. |

## Planned service schedule register

| Column | What to write |
|---|---|
| `code` ★ | A short name of your own for this row, used once. HVAC-014, for example. |
| `task` ★ | What is to be done. |
| `category` ★ | The group it belongs to, such as Heating or Cleaning. |
| `scope` ★ | What it covers. |
| `frequency` ★ | How often, such as Weekly or Every 6 months. |
| `last_completed` ★ | A date, as 2027-03-31. |
| `next_due` ★ | A date, as 2027-03-31. |
| `statutory` | Yes or No. |
| `owner` ★ | Who is responsible for it, as a role and not a person's name. |
| `provider` | The company or team that does it. |
| `status` ★ | One of *Active*, *Due*, *Overdue*. |
| `note` | Anything else that somebody should know. |

## Project handover, as-built and O&M records

| Column | What to write |
|---|---|
| `reference` ★ | The number it has in your own system, used once. |
| `asset` ★ | The equipment, by its name in the building's model. |
| `document_kind` ★ | What sort of document it is, such as a manual, a drawing or a certificate. |
| `issued` ★ | A date, as 2027-03-31. |
| `issued_by` | The company or team that wrote it. |
| `status` ★ | One of *Held*, *Outstanding*. |

## Public event register

| Column | What to write |
|---|---|
| `event` ★ | The name of the event. |
| `title` ★ | What it is called. |
| `venue` ★ | The room it is in, by its number or name in the building's model. |
| `date` ★ | A date, as 2027-03-31. |
| `starts` ★ | When it starts, as 2027-03-31T18:00. |
| `ends` | When it ends, as 2027-03-31T20:00. |
| `doors_open` | When people can come in, as 2027-03-31T17:30. |
| `check_in_from` | From when tickets are checked, as 2027-03-31T17:30. |
| `entrance` ★ | Which entrance to use. |
| `registration` ★ | One of *Required*, *Walk-up*, *Closed*. |
| `companion` | Whether a visitor may bring somebody, and how many. |
| `access_note` | What a visitor with a disability should know about getting there. |
| `previous_venue` | Where it was going to be, if it was moved. |
| `status` ★ | One of *Scheduled*, *Moved*, *Cancelled*. |
| `owner` | Who is responsible for it, as a role and not a person's name. |

## Register of checks that are due

| Column | What to write |
|---|---|
| `ref` ★ | A number of your own for this row, used once. One row for each time a check is due. |
| `check` ★ | What is checked, such as Weekly fire alarm test. |
| `due_on` ★ | The day it is due, as 2027-03-31. |
| `completed_on` | The day it was done, as 2027-03-31. Empty until then. |
| `responsible_role` ★ | Who has to see that it is done, as a role and not a person's name. |
| `location` | The room it is in, by its number or name in the building's model. |
| `status` ★ | One of *Open*, *Done*. |
| `note` | Anything else that somebody should know. |

## Registered energy tariffs

| Column | What to write |
|---|---|
| `reference` ★ | The number it has in your own system, used once. |
| `utility` ★ | Electricity, gas, water or heat. |
| `unit_rate` ★ | A number, without its unit. |
| `standing_charge` | A number, without its unit. |
| `currency` ★ | GBP, EUR, USD. |
| `start` ★ | A date, as 2027-03-31. |
| `end` | A date, as 2027-03-31. |
| `supplier` ★ | The company it comes from. |

## Risk assessments

| Column | What to write |
|---|---|
| `reference` ★ | The number it has in your own system, used once. |
| `hazard` ★ | What could cause harm. |
| `area` | The room it is in, by its number or name in the building's model. |
| `assessed` ★ | A date, as 2027-03-31. |
| `review_due` ★ | A date, as 2027-03-31. |
| `assessor_role` | Who assessed it, as a role. |
| `status` ★ | One of *Current*, *Due*, *Overdue*. |

## Room bookings

| Column | What to write |
|---|---|
| `reference` ★ | The number it has in your own system, used once. |
| `room` ★ | The room it is in, by its number or name in the building's model. |
| `start` ★ | A date and time, as 2027-03-31T09:00. |
| `end` ★ | A date and time, as 2027-03-31T09:00. |
| `booked_by_role` ★ | Who booked it, as a role and not a person's name. |
| `expected_attendees` | A whole number. |
| `status` ★ | One of *Confirmed*, *Provisional*, *Cancelled*. |

## Saving measure register

| Column | What to write |
|---|---|
| `code` ★ | A short name of your own for this row, used once. HVAC-014, for example. |
| `measure` ★ | What was changed. |
| `system` ★ | The system it is part of, such as Heating or Access control. |
| `area` | What it was changed on, such as Lighting or Heating. |
| `saves` ★ | One of *Electricity*, *Gas*, *Heat*, *Water*. |
| `status` ★ | One of *Done*, *Under way*, *Approved*, *Proposed*, *Rejected*. |
| `done_on` | A date, as 2027-03-31. |
| `planned_for` | A date, as 2027-03-31. |
| `unit` ★ | What it is counted in, such as each, m or kWh. |
| `expected_saving_per_year` | A number, without its unit. |
| `measured_saving_per_year` | A number, without its unit. |
| `measured_how` | How the saving was worked out. |
| `cost` | A number, without its unit. |
| `money_saved_per_year` | A number, without its unit. |
| `currency` | GBP, EUR, USD. |
| `payback_years` | A number, without its unit. |
| `owner` ★ | Who is responsible for it, as a role and not a person's name. |
| `note` | Anything else that somebody should know. |

## Service / maintenance / supply contracts

| Column | What to write |
|---|---|
| `reference` ★ | The number it has in your own system, used once. |
| `scope` ★ | What it covers. |
| `provider` ★ | The company or team that does it. |
| `start` ★ | A date, as 2027-03-31. |
| `end` ★ | A date, as 2027-03-31. |
| `status` ★ | One of *Active*, *Expired*, *Notice served*. |
| `owner_role` | Who is responsible for it, as a role and not a person's name. |

## Service continuity register

| Column | What to write |
|---|---|
| `provision` ★ | What keeps things going, such as a generator or a second line. |
| `service` ★ | What has to keep going. |
| `depends_on` ★ | What it cannot do without. |
| `criticality` | How much depends on it, such as High, Medium or Low. |
| `alternative_location` ★ | Where people go instead. |
| `alternative_path` | The other way to do it. |
| `alternative_capacity` | How much of the normal work that can take. |
| `ride_through_minutes` | A whole number. |
| `last_proved_on` | A date, as 2027-03-31. |
| `next_due` | A date, as 2027-03-31. |
| `evidence_ref` | Where the proof is, such as a certificate number or a file name. |
| `status` ★ | One of *Verified*, *Unverified*, *None*, *Overdue*. |
| `owner` | Who is responsible for it, as a role and not a person's name. |
| `note` | Anything else that somebody should know. |

## Stakeholder group register

| Column | What to write |
|---|---|
| `code` ★ | A short name of your own for this row, used once. HVAC-014, for example. |
| `name` ★ | What people call it. |
| `category` ★ | One of *Occupant*, *Operations*, *Specialist*, *External*, *Governance*, *Visitor*. |
| `primary_need` ★ | What this group mostly wants to know. |
| `served_by` ★ | The team that looks after them. |
| `accountable_for` | What this group decides or answers for. |
| `access_tier` ★ | How much this group may see, in the words of your access rules. |
| `presence` ★ | When this group is in the building. |
| `data_needs` ★ | The information this group asks for. |
| `status` ★ | One of *Active*, *Occasional*, *Inactive*. |
| `note` | Anything else that somebody should know. |

## Stores and stock register

| Column | What to write |
|---|---|
| `code` ★ | A short name of your own for this row, used once. HVAC-014, for example. |
| `item` ★ | What it is. |
| `kind` ★ | One of *Consumable*, *Spare*, *Loan*, *Surplus*. |
| `category` | The group it belongs to, such as Heating or Cleaning. |
| `store` ★ | The room it is in, by its number or name in the building's model. |
| `on_hand` ★ | A whole number. |
| `minimum` ★ | A whole number. |
| `unit` | What it is counted in, such as each, m or kWh. |
| `used_for` | What it is needed for. |
| `supplier` | The company it comes from. |
| `lead_time_days` | A whole number. |
| `last_counted` ★ | A date, as 2027-03-31. |
| `next_due` | A date, as 2027-03-31. |
| `status` ★ | One of *In stock*, *Low*, *On order*, *Out of stock*, *Available for reuse*, *Withdrawn*. |
| `accountable_role` | Who answers for it, as a role and not a person's name. |
| `note` | Anything else that somebody should know. |

## Sustainability and carbon targets

| Column | What to write |
|---|---|
| `reference` ★ | The number it has in your own system, used once. |
| `metric` ★ | What is measured, such as Electricity per m2. |
| `target_value` ★ | A number, without its unit. |
| `unit` ★ | What it is counted in, such as each, m or kWh. |
| `baseline_value` ★ | A number, without its unit. |
| `baseline_period` ★ | The time the target is compared with, such as 2019-20. |
| `target_date` ★ | A date, as 2027-03-31. |
| `authority` ★ | Whose decision or rule it is. |
| `status` ★ | One of *On track*, *At risk*, *Met*. |

## Teaching AV readiness register

| Column | What to write |
|---|---|
| `component` ★ | The piece of equipment in the room, such as Projector or Microphone. |
| `name` ★ | What people call it. |
| `room` ★ | The room it is in, by its number or name in the building's model. |
| `kind` ★ | What sort it is, in a word or two. |
| `audio_path` ★ | Yes or No. |
| `supports_format` | What it can be used for, such as hybrid meetings or recording. |
| `last_checked` | A date, as 2027-03-31. |
| `evidence_ref` | Where the proof is, such as a certificate number or a file name. |
| `next_due` | A date, as 2027-03-31. |
| `state` ★ | One of *Ready*, *Degraded*, *Failed*, *Unevidenced*. |
| `owner` | Who is responsible for it, as a role and not a person's name. |
| `note` | Anything else that somebody should know. |

## Timetabled session register

| Column | What to write |
|---|---|
| `code` ★ | A short name of your own for this row, used once. HVAC-014, for example. |
| `module` ★ | The course and its code. |
| `room` ★ | The room it is in, by its number or name in the building's model. |
| `floor` | The floor it is on. |
| `session_date` ★ | A date, as 2027-03-31. |
| `weekday` ★ | The day of the week. |
| `starts_at` ★ | The time it starts, as 09:00. |
| `ends_at` ★ | The time it ends, as 10:50. |
| `duration_minutes` ★ | A whole number. |
| `session_kind` ★ | What sort of class it is, such as Lecture or Lab. |
| `status` ★ | One of *Scheduled*, *Completed*, *Cancelled*. |

## Waste collection point register

| Column | What to write |
|---|---|
| `point` ★ | The name of the bin or collection point. |
| `name` ★ | What people call it. |
| `station` ★ | The group of bins it stands in. |
| `location` ★ | The room it is in, by its number or name in the building's model. |
| `stream_record` ★ | The stream's name in the waste returns. |
| `stream_label` ★ | The words on the bin. |
| `aperture` | The shape of the opening, such as Round or Slot. |
| `capacity_litres` | A whole number. |
| `fill_percent` | A whole number. |
| `fill_threshold` | A whole number. |
| `next_collection` ★ | A date, as 2027-03-31. |
| `service_period` ★ | When it is emptied. |
| `temporary` ★ | Yes or No. |
| `status` ★ | One of *Active*, *Overdue*, *Withdrawn*. |
| `owner` | Who is responsible for it, as a role and not a person's name. |
| `note` | Anything else that somebody should know. |

## Waste contractor monthly returns

| Column | What to write |
|---|---|
| `code` ★ | A short name of your own for this row, used once. HVAC-014, for example. |
| `name` ★ | What people call it. |
| `month` ★ | The month, as 2027-03. |
| `period_start` ★ | A date, as 2027-03-31. |
| `period_end` ★ | A date, as 2027-03-31. |
| `stream` ★ | What goes in, such as Mixed recycling or Food. |
| `tonnes` | A number, without its unit. |
| `diverted_pct` | A number, without its unit. |
| `treatment` | What is done with it, such as Recycled or Energy recovery. |
| `weighing` | How the weight is known, such as Weighed or Estimated. |
| `contractor` | The company that does the work. |
| `status` ★ | One of *Confirmed*, *Pending*, *Query*, *Provisional*. |
| `note` | Anything else that somebody should know. |

## Workspace profile register

| Column | What to write |
|---|---|
| `code` ★ | A short name of your own for this row, used once. HVAC-014, for example. |
| `name` ★ | What people call it. |
| `room` ★ | The room it is in, by its number or name in the building's model. |
| `floor` ★ | The floor it is on. |
| `kind` ★ | What sort it is, in a word or two. |
| `seats` ★ | A whole number. |
| `bookable` ★ | Yes or No. |
| `power` ★ | Sockets and where they are. |
| `network` ★ | Wired and wireless network, and what it is like. |
| `daylight` | How much daylight there is. |
| `noise` ★ | How loud it usually is. |
| `calls_ok` ★ | Yes or No. |
| `group_ok` ★ | Yes or No. |
| `access` ★ | Who may use it, and whether it has to be booked. |
| `hours` ★ | When it can be used, such as Mon-Fri 08:00-20:00. |
| `busiest` ★ | When it is full, such as Tue-Thu 10:00-15:00. |
| `quietest` ★ | When it is empty. |
| `setup_minutes` | A number, without its unit. |
| `recovery_minutes` | A number, without its unit. |
| `vertical_route` ★ | The stair or lift that is used. |
| `status` ★ | One of *Active*, *Restricted*, *Unavailable*. |
| `note` | Anything else that somebody should know. |
