---
title: Choose a Language Model
description: "Use a model on your own computer, on your own server or from a hosted service with a key. Try it, change to it, and change back, all in the console."
layout: post
category: docs
permalink: /docs/language-models/
date: 2026-12-31
mermaid: true
---

OntoSage reads a question with a language model, looks the facts up in your building's own data, and
writes the answer with the same model. The model holds no facts about the building and does no arithmetic.
So you can change it at any time, and nothing in the building's data has to change with it.

| You want | Use |
|---|---|
| The best answers we measured | `qwen3.8:27b` on a graphics card with 24 GB |
| The quickest answers, or a card with 16 GB | `gpt-oss:20b` |
| No graphics card | A hosted service, with a key. Questions, and what is looked up for them, then go to that company |

How we got to this is on its own page: [The models we tried]({{ '/docs/model-results/' | relative_url }}).

```mermaid
%% caption: Three places a model can run. OntoSage talks to all of them in the same way, and a second model stands in when the first cannot be reached.
flowchart TB
    Q(["Question"]):::user --> O["OntoSage"]
    O <--> D[("Your building's model,<br/>records and readings")]:::store
    O --> C{"Can the chosen<br/>model be reached?"}:::check
    C -- yes --> M["The chosen model"]:::llm
    C -- no --> S["The one that<br/>stands in"]:::llm
    M -.- P1["Ollama on<br/>this computer"]:::ext
    M -.- P2["A model server<br/>of your own"]:::ext
    M -.- P3["A hosted service<br/>with a key"]:::ext

    classDef user fill:#f1f5f9,stroke:#475569
    classDef store fill:#ecfdf5,stroke:#059669
    classDef check fill:#fffbeb,stroke:#d97706
    classDef llm fill:#f5f3ff,stroke:#7c3aed
    classDef ext fill:#ffffff,stroke:#94a3b8
```

## Add a model

Open the console at `http://127.0.0.1:3001`, sign in, and choose **AI & Models**.

![The AI and Models page with two models set up]({{ '/assets/images/screenshots/console-models.png' | relative_url }})
*Two models are set up. One answers, the other stands in.*

1. Press **+ Add a model** and choose where the model is. The address of a known service is filled in.
2. Paste the key. The form links to the page of the service where a key is made.
3. Press **List its models** and pick one, or type its name.
4. Set **Questions at once** to the number of requests the model's server works on together. More than that only
   makes people wait where they cannot see it.
5. Press **Try it**.
6. Press **Save**.

![The form for a new model, with a hosted service chosen]({{ '/assets/images/screenshots/console-model-add.png' | relative_url }})
*The form says when questions would go to another company, and when we have not measured a service.*

### What "Try it" does

It goes the way of a real question, in four steps, and says which one fails:

| Step | If it fails |
|---|---|
| Reach the service | The address is wrong, the server is off, or the key is refused |
| Have the model write a word | The key is right but the account has no credit, or the model's name is wrong |
| Have it call a lookup | The model cannot use tools. Choose another: OntoSage's answers depend on this |
| Have it answer from what the lookup gave | The model does not use what it was given |

### Keys

A key is kept in the file `.env` on the computer OntoSage runs on. The console never shows it again, not
even to an administrator; it says only that there is one. To replace it, press **Change** and paste the
new one. The console's audit log records who changed the model.

## Change to another model, and back

Press **Use this one** on its card. The page then offers **Restart service**. The restart took 48 and
81 seconds when we timed it, and nobody can ask in that time. The earlier model keeps its card, so the
way back is the same button.

## Let a second model stand in

Press **Let it stand in** on a second model. It answers when the chosen one cannot be reached, keeps
failing, or has no credit left. The chosen one takes over again as soon as it is back. Choose one on
another machine or from another company: two models on one server fail together.

If the model that stands in is a hosted service, questions go there while it stands in.

## Where a model can come from

| Service | Key | Do questions leave your network? | Tried with OntoSage |
|---|---|---|---|
| A model server of your own: Ollama, vLLM, LM Studio or llama.cpp | if it asks for one | no | with Ollama: yes, measured |
| [Ollama](https://ollama.com) on the same computer or in your network | none | no | yes |
| Ollama Cloud | [make one](https://ollama.com/settings/keys) | yes | in summer 2026, with `gpt-oss:120b`; not with today's lookups |
| OpenAI | [make one](https://platform.openai.com/api-keys) | yes | the key and the list of its models only |
| Azure OpenAI | [in your Azure account](https://portal.azure.com) | yes, to your own Azure account | no |
| Google Gemini | [make one](https://aistudio.google.com/apikey) | yes | no |
| Mistral | [make one](https://console.mistral.ai/api-keys) | yes | no |
| Groq | [make one](https://console.groq.com/keys) | yes | no |
| OpenRouter, for the models of many companies | [make one](https://openrouter.ai/keys) | yes | no |

All of them speak one protocol, chat completions, which OpenAI made and the others took over. The services
marked "no" are set up from their published descriptions and have not answered for OntoSage. In December 2026
our accounts at OpenAI and Ollama Cloud had no credit: both took the key, listed their models, and refused to
write. Press **Try it** before you rely on a service.

The services differ in small ways: some refuse a setting that others need. OntoSage learns this from the
refusal, sends the request again without that setting, and remembers it. A service that is missing here is
one more entry in `config/model_services.yaml`, and no code.

> **Before you use a hosted service.** For every question it receives the question, the conversation so far,
> and what was looked up: names of rooms, readings, entries of registers and passages of documents. Your
> access rules are applied first, so what a person may not see is not looked up for them. Check that your
> building's rules allow the rest.

## Run a model on this computer

With a graphics card of 16 GB or more, install [Ollama](https://ollama.com) and fetch the model:

```bash
ollama pull gpt-oss:20b
```

In the console choose **Ollama on this computer or in your network**. The address is already right.

## Run a model on a server of your own

It takes a Linux machine with an NVIDIA card. Install [Ollama](https://ollama.com/download/linux) there, then start
it with four settings and fetch the model (about 20 GB for `qwen3.8:27b`):

```bash
export OLLAMA_HOST=127.0.0.1:18100     # listens on this server only
export OLLAMA_CONTEXT_LENGTH=32768     # how much the model reads at a time
export OLLAMA_NUM_PARALLEL=2           # answers written at once; 4 for gpt-oss:20b
export OLLAMA_KEEP_ALIVE=-1            # the model stays on the card
ollama serve &
ollama pull qwen3.8:27b
```

To have it come back after a restart of the server, give the same four settings to Ollama's own service:
`sudo systemctl edit ollama`, with a line `Environment="NAME=value"` for each under `[Service]`.

**Ollama asks nobody for a key.** So leave it on `127.0.0.1`, and do not open its port to the network.

OntoSage on another machine reaches it in one of two ways:

- **Through SSH.** Nothing is opened on either machine. Put this in `.env` and run `docker compose up -d`:

  ```bash
  COMPOSE_PROFILES=model-tunnel
  MODEL_TUNNEL_TO=user@server
  MODEL_TUNNEL_KEY_FILE=C:/Users/you/.ssh/model_key
  ```

  In the console choose **A model server of your own**, give the address `http://model-tunnel:18100/v1`, and leave
  the key empty. OntoSage keeps the link open and makes it again when it breaks.
- **Behind your web server, with HTTPS.** Let the web server ask for a key, and give its address and the key in
  the console.

**Use an SSH key that can do nothing else.** Make one for this purpose, and put this before it in the
server's `~/.ssh/authorized_keys`:

```text
restrict,port-forwarding,permitopen="127.0.0.1:18100" ssh-ed25519 AAAA... ontosage-model
```

vLLM, LM Studio and llama.cpp speak the same protocol. Start them with tool calls switched on, as their own guides
say, and add them in the same way. We have not run OntoSage with them.

### How many people can it serve?

One card of 24 GB writes two answers of `qwen3.8:27b` at a time, or four of `gpt-oss:20b`. Further questions wait,
and the chat says so. It has not been tested with many people asking at once.

## What a model has to be able to do

- **Call tools.** OntoSage offers the model lookups, and the model decides which to make. A model that writes well
  and cannot call a lookup is of no use here. The third step of **Try it** finds out.
- **Read at least 32,000 tokens at a time.** What was looked up is given to it in full.
- **Fit on the card.** A model that lies partly outside it is several times slower.

The model that finds documents by their meaning is a separate, smaller one. It runs inside OntoSage and does not
change with this choice; see [Configuration]({{ '/docs/configuration/' | relative_url }}#embeddings-and-retrieval).

## The settings behind the page

The page writes these to `.env`. You can also set them by hand; a restart applies them.

| Setting | What it is |
|---|---|
| `MODEL_PROVIDER` | `hosted` for everything that speaks the OpenAI protocol, `local` for Ollama's own. `cloud` and `openai` are older values that still work |
| `HOSTED_LLM_BASE_URL`, `HOSTED_LLM_MODEL`, `HOSTED_LLM_API_KEY` | The model in use. For a server that asks for no key, write `no-key-needed` as the key: it may not be empty |
| `HOSTED_LLM_MAX_CONCURRENCY`, `HOSTED_PIPELINE_CONCURRENCY` | Requests, and chat turns, at once |
| `OLLAMA_BASE_URL`, `OLLAMA_MODEL`, `OLLAMA_NUM_CTX` | The same for `local` |
| `SAVED_MODEL_<n>_NAME`, `_SERVICE`, `_URL`, `_MODEL`, `_API_KEY`, `_AT_ONCE` | The models on the page, numbered from 1 |
| `SAVED_MODEL_STAND_IN` | The number of the one that stands in; empty for none |
| `MODEL_TUNNEL_TO`, `_PORT`, `_KEY_FILE`, `_HOST_KEY` | The way to a model server through SSH |

A new building made with `scripts/new_building.py` on the same computer takes the models over.

## When something is wrong

| What you see | What it is |
|---|---|
| "it refused the key" | The key is wrong or was withdrawn |
| "the key is right, but the account has no credit left" | Add credit at the service. The model that stands in answers until then |
| "nothing answers at its address" | The server is off, the address is wrong, or a VPN is down |
| "it did not answer in time" | The model is being loaded. Try again after a minute |
| The third step of **Try it** fails | The model cannot call tools. Choose another |
| One model is chosen and another answers | The service has not been restarted since |
| The first answer after a restart is slow | We measured 54 s once. The following ones are not |
| `model-tunnel` restarts again and again | `docker compose logs model-tunnel` says why: no server named, no key file, or a key the server does not know |

## See also

- [The models we tried]({{ '/docs/model-results/' | relative_url }}): how well each answered, how long it took, and what that does not show.
- [Looking things up]({{ '/docs/lookups/' | relative_url }}): what the model is asked to do.
- [Configuration]({{ '/docs/configuration/' | relative_url }}#model-provider): the settings behind the page.
- [Security]({{ '/docs/security-rbac/' | relative_url }}#what-leaves-the-computer): what leaves the computer.
