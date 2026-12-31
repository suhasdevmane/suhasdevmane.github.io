---
title: Use OntoSage
description: "How to ask a building questions: rooms and times, follow-ups, charts, files, alerts, and how to check an answer."
layout: post
category: docs
permalink: /docs/using-ontosage/
date: 2026-07-03
---

This page is for the people who ask: staff, visitors, facility managers, researchers. You write a
question in ordinary words and get an answer from the building's own model, readings and records.
You do not need to know sensor names or any query language.

If OntoSage is not running for your building yet, start with
[Set up a new building]({{ '/docs/new-building/' | relative_url }}).

## Open the chat

The person who runs OntoSage gives you an address. On the computer it runs on, it is
`http://127.0.0.1:3000`. Sign in with the email and the password you were given. Then type
a question and press Enter. Answers usually take from a few seconds to half a minute, because the
readings are looked up while you wait; with a small computer or a busy one it can be longer.

![A question about a room, and its answer]({{ '/assets/images/screenshots/chat-answer.png' | relative_url }})
*A question in ordinary words, and an answer with its figures.*

## Ask well

| Do this | Example |
|---|---|
| Name the place | *What was the temperature in **room 1.04** yesterday?* · *How many people were on the **second floor** at noon?* |
| Name the time | *How much electricity did we use **in November**?* · ***Between 14 and 20 December**, which room had the most CO2?* |
| Ask for several rooms at once | *Which meeting rooms were empty all day on Tuesday?* |
| Use your own words | *stuffy*, *freezing*, *the canteen* and *the lift* are understood. Names that only your building uses can be added by its manager |
| Ask in one go when it belongs together | *Compare the CO2 of rooms 1.02 and 2.02 last week and tell me which one needs more air.* |

If you give no time, a question about a reading means now. If a name fits several places, you are asked
which one you mean; answer with its name or number.

## Go on from an answer

You can go on as you would with a person. The place, the time and the subject are carried over until you
name another.

> **You:** Which room had the highest CO2 last week?<br/>
> **You:** And the lowest?<br/>
> **You:** What about humidity in the same room?<br/>
> **You:** Show me that as a chart.<br/>
> **You:** Can I have the readings as a file?

![A follow-up question]({{ '/assets/images/screenshots/chat-going-on.png' | relative_url }})
*The second question does not repeat the place or the time.*

*"Upstairs"* and *"the upper floors"* mean every floor above the ground floor, and the answer says that it
read them so. If you are asked which room you mean and do not know, name a floor or say *"all of them"*.

Start a **new chat** for a new subject. It keeps answers from picking up something you meant earlier.

## Charts and files

Ask for the form you want: *"draw"*, *"plot"*, *"as a chart"* for a picture, *"as a CSV"* or *"to
download"* for a file. The picture and the file are made from the same readings as the answer, so the
two cannot disagree.

![A chart made from readings]({{ '/assets/images/screenshots/chat-chart-new.png' | relative_url }})
*A chart asked for in the chat.*

If the building has drawings, *"show me floor 1"* gives the plan of a floor, and *"how do I get from
Reception to room 2.02?"* gives a route.

## Check where an answer came from

Under an answer about the building is **How I know this**. Open it to see the sensors, the records or
the documents that were read, and the period. Use it when a figure matters, or when an answer
surprises you.

![Where an answer came from]({{ '/assets/images/screenshots/chat-how-i-know.png' | relative_url }})
*The panel names what was read.*

Answers can be wrong. The most common reason is that a question was understood differently from how you
meant it: another room, another day, an average instead of the highest value. The answer states the place
and the period it used, so check those first and say it again more exactly if they are not what you
meant. Do not use OntoSage alone for a decision about safety.

## When there is no answer

OntoSage answers from what the building holds. When something is missing, it says what:

| The answer says | It means |
|---|---|
| There is no such room, or no such sensor in it | The name is not in the building's model, or nothing there measures it. It often names what is measured nearby |
| There are no readings for that time | The sensor exists, and has nothing stored for the period you asked about |
| There is no record of that | The building keeps no such register, or the register has no such row |
| It may not be shown | The rules of the building limit what your role may see, for example single readings of one room |
| It is not in the building's data | OntoSage can explain general terms such as *CO2* or *delta-T*, and can look up the weather or search the web when the building's manager has left that on. Such an answer is not about your building |

What you asked is noted without your name for the building's manager, who can add what is missing.

## Safety and emergencies

In an emergency, ring the emergency services or the building's own emergency number first, and do not
wait for an answer in the chat.

*"Is the building safe right now?"* gets no yes or no, because no record can promise it. You get what is
recorded as wrong at this moment, each with its place and date, any closure, and who decides. In the same
way, no exit is called the safest: that depends on where you are and where the danger is. You get the
exits, the assembly point and the building's evacuation instructions, when the building has recorded them.
If you say that one way out is blocked, you get the other marked fire exits and the instruction to use the
stairs and never the lift. A refuge, where people who cannot use the stairs wait for help, is named as that.

## Report a problem

Say what is wrong and where: *"The tap in the second floor kitchen is dripping"* or *"There is a cable
across the corridor by 1.03"*. It is saved as a report with a number, and the building's manager sees
it. Ideas and complaints work the same way.

## Be told when something happens

*"Tell me when the CO2 in room 2.02 goes above 1000 ppm"* sets an alert of your own. OntoSage repeats
what it will watch and how you will be told: at your next answer in the chat, and on the building's
message channel if it has one. Say *"show my alerts"* to see them, and *"stop that alert"* to end one.

It also remembers what you ask it to: *"Remember that I work in room 2.03"*.

## What it does not do

- **It does not find people.** Questions about where a named person is are refused.
- **It does not book rooms or order things.** It can say which rooms are free if the building keeps its
  bookings in a register.
- **It does not switch anything.** Requests to change a light, a door or a temperature are declined, or
  noted for staff who may do so.

## What to ask, by role

[The stakeholder guide]({{ '/docs/stakeholder-guide/' | relative_url }}) lists kinds of questions with
examples for occupants, facility managers, energy staff, safety staff, researchers and others, and
what a building needs for each. A quick start for any building:

- *What can you tell me about this building?*
- *What can you measure in room …?*
- *When is the building open?*
- *Which room was warmest yesterday afternoon?*
- *What needs attention this week?*
- *Which rooms are booked now and stand empty?* (needs a register of bookings and people counts)
- *How do you keep the use at night low?* (names what the building switches off by itself, and what it does not)

## See also

- [Conversations and follow-ups]({{ '/docs/conversation/' | relative_url }}): how a conversation is carried on, for developers.
- [Checks and honest answers]({{ '/docs/checks-and-honesty/' | relative_url }}): what is checked before an answer is given.
