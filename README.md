# DemenCare — physical, conversational memory companion

DemenCare helps a person living with early-stage dementia ("Mak") with spoken reminders, answers grounded in caregiver-approved records, photo memory cards and a one-tap call to family. Voice runs on the **Agora Conversational AI Engine** (with MCP tools) and **Agora RTC**; the **ESP-Mosaico** is Mak's screen, touch and camera.

| Piece | Where |
| --- | --- |
| Voice agent (prompt, MCP tools, VAD, STT/LLM/TTS) | `lib/demencare/agent.ts`, started by `app/api/invite-agent` |
| MCP tool server for the agent | `app/api/mcp` → `lib/demencare/mcp.ts` (`get_personal_fact`, `get_today_schedule`, `record_reminder_response`, `request_caregiver_call`, `get_call_status`) |
| Reminder engine, cards, calls, device events | `lib/demencare/engine.ts` (server-side, re-prompts once, then `no_response`) |
| In-memory demo data (fictional) | `lib/demencare/store.ts` |
| Mak's companion (`/voice`) | voice session + `components/demencare/DeviceView.tsx` (device mirror, touch, laptop-camera QR fallback) + `components/BoardSerialPanel.tsx` (USB bridge to the Mosaico) |
| Caregiver portal (`/caregiver`) | edit facts live, send reminders, see responses and repeated questions, print memory cards, answer calls |
| Mosaico IDEA spec + serial protocol | `device/IDEA_BRIEF.md` |

### Run the demo

1. `pnpm install`, then put your Agora credentials in `.env.local` (see `env.local.example`).
2. `pnpm dev` and open `http://localhost:3000/voice` (Mak's device station) in Chrome/Edge on the laptop next to the Mosaico.
3. For live agent tools, expose the app publicly and restart:
   `cloudflared tunnel --url http://localhost:3000` → set `DEMENCARE_PUBLIC_URL=https://<name>.trycloudflare.com` in `.env.local`.
   Without it, approved facts are put in the agent prompt at start (no live edits, no voice-triggered calls).
4. Click **Start conversation**. Open **ESP board → Connect board** and pick the Mosaico's port to bridge the device.
5. Open `/caregiver` on a phone (same URL via the tunnel). Use **Send now** on a reminder, edit "Aisyah's visit", print the memory cards.

Demo-friendly timing: `DEMENCARE_REPROMPT_SECONDS=60`, `DEMENCARE_NO_RESPONSE_SECONDS=30`.

Safety boundaries: the model never states a personal fact without a tool result; reminder statuses are never treated as proof that medicine was taken; call status comes only from real call state; memory cards use QR codes, not face recognition; camera frames are never stored or uploaded.

## Website

- `/` — introduction, capabilities, guided demo, technology and FAQ.
- `/caregiver.html` — fictional-data caregiver portal; `/caregiver.html#patient` opens the patient simulator.
- `/voice` — existing Agora developer voice lab and board serial interface. Not a validated patient assistant.

Run `npm ci` then `npm run dev` or `npm run build`. The Vercel deployment uses the matching npm lockfile; the older pnpm lockfile is not used for the website build. See [DemenCare website notes](docs/DEMENCARE_WEBSITE.md). No real patient data or public Agora credentials.

---
- `/caregiver` — **live** caregiver portal (backend-connected); `/voice` — Mak's live companion (Agora voice + device mirror).

### ESP-Mosaico device app

The DemenCare IDEA for the ESP-Mosaico lives in `device/` (spec and protocol: `device/IDEA_BRIEF.md`). It polls `/api/demencare/device/poll` over Wi-Fi, posts touch and QR memory-card events to `/api/demencare/device/events`, and can start an on-device voice session with `/api/demencare/device/voice`.

---

# Agora Conversational AI Next.js Quickstart

[![Build](https://github.com/AgoraIO-Conversational-AI/agent-quickstart-nextjs/actions/workflows/build-check.yml/badge.svg)](https://github.com/AgoraIO-Conversational-AI/agent-quickstart-nextjs/actions/workflows/build-check.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D22-brightgreen)](https://nodejs.org/)

Build a production-style voice agent in minutes with Next.js and the Agora Conversational AI Engine, including voice agent visualizer ([Agent UIKit](https://agoraio-conversational-ai.github.io/agent-uikit/)), live transcript, and real-time pipeline latency via `AGENT_METRICS` ([Agent Toolkit](https://github.com/AgoraIO-Conversational-AI/agent-client-toolkit-ts)).

## Prerequisites

- [Node.js 22+](https://nodejs.org/en/download/)
- [pnpm](https://pnpm.io/installation)
- [Agora CLI](https://github.com/AgoraIO-Community/cli)

## Run It

Getting started is quick and easy: install the CLI _(skip if you already have it)_ , scaffold the Next.js quickstart using the Agora CLI, install dependencies, and run.

1. **Install the Agora CLI and sign in**
   _(skip if `agora` is already on your PATH)_:

   macOS and Linux:

   ```bash
   curl -fsSL https://raw.githubusercontent.com/AgoraIO/cli/main/install.sh | sh -s -- --add-to-path
   ```

   Windows PowerShell:

   ```powershell
   irm https://dl.agora.io/cli/install.ps1 | iex
   ```

   If the Windows install command fails in PowerShell, try running the macOS/Linux command from [Git Bash](https://git-scm.com/downloads/win), then open a new terminal and run `agora --help` to confirm the CLI is on your PATH.

   Then verify and sign in:

   ```bash
   agora --help
   agora login
   ```

   If `agora --help` is not found after install, close and reopen your terminal, then try again. If it still fails, check that the installer-added Agora CLI location is on your shell `PATH`.

2. **Scaffold and run**
   `agora init` clones the starter, binds an Agora project, and writes `.env.local`. (replace `my-nextjs-demo` with your own project name):

   ```bash
   agora init my-nextjs-demo --template nextjs
   cd my-nextjs-demo
   pnpm install
   pnpm dev
   ```

3. Open [http://localhost:3000/voice](http://localhost:3000/voice) and click **Start conversation**.

If the agent does not join or transcripts do not appear, run **`agora project doctor --deep`** to check credentials, feature enablement, network reachability, and local env binding.

### Working from a clone of this repository

Use this path if you already cloned **this** repo (for example to contribute or fork):

```bash
git clone https://github.com/AgoraIO-Conversational-AI/agent-quickstart-nextjs.git
cd agent-quickstart-nextjs
agora login
agora project use <your-project>
pnpm install
agora project env write .env.local
agora project doctor --deep
pnpm dev
```

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FAgoraIO-Conversational-AI%2Fagent-quickstart-nextjs&project-name=agent-quickstart-nextjs&repository-name=agent-quickstart-nextjs&env=NEXT_PUBLIC_AGORA_APP_ID,NEXT_AGORA_APP_CERTIFICATE&envDescription=Agora%20credentials%20needed%20to%20run%20the%20app&envLink=https%3A%2F%2Fgithub.com%2FAgoraIO-Conversational-AI%2Fagent-quickstart-nextjs%23run-it&demo-title=Agora%20Conversational%20AI%20Next.js%20Quickstart&demo-description=Official%20Next.js%20quickstart%20for%20building%20browser-based%20voice%20AI%20with%20Agora&demo-image=https%3A%2F%2Fraw.githubusercontent.com%2FAgoraIO-Conversational-AI%2Fagent-quickstart-nextjs%2Fmain%2F.github%2Fassets%2FConversation-Ai-Client.gif)

To populate Vercel env vars from your bound Agora project:

```bash
agora project use <your-project>
agora project env write .env.local
rg "^(NEXT_PUBLIC_AGORA_APP_ID|NEXT_AGORA_APP_CERTIFICATE)=" .env.local
```

Copy those two values into Vercel Project Settings -> Environment Variables.

### Environment variables

Defined in [`env.local.example`](env.local.example).

| Variable                     | Required | Notes                                                            |
| ---------------------------- | :------: | ---------------------------------------------------------------- |
| `NEXT_PUBLIC_AGORA_APP_ID`   |    ✅    | Agora Console → Project → App ID.                                |
| `NEXT_AGORA_APP_CERTIFICATE` |    ✅    | Agora Console → Project → App Certificate. **Server-side only.** |

The default agent configuration in [`app/api/invite-agent/route.ts`](app/api/invite-agent/route.ts) uses Agora-managed STT, LLM, and TTS, so no extra vendor API keys are required for the base quickstart.

## Commands

```bash
# Dev
pnpm dev                # start the Next.js dev server

# Quality
pnpm run lint           # eslint
pnpm run typecheck      # tsc --noEmit
pnpm run doctor         # local prereqs + env binding

# CI / pre-ship
pnpm run verify:api     # API contract checks
pnpm run build          # production build
pnpm run verify         # doctor + lint + typecheck + verify:api + build
```

Run `pnpm run verify` before shipping changes — it covers local prerequisites, lint, type safety, the core API route contracts, and the production build.

## Architecture

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./system-architecture-dark.svg">
  <img src="./system-architecture.svg" alt="System architecture">
</picture>

The browser fetches a combined RTC + RTM token (`buildTokenWithRtm`) from this app, joins the channel using a single RTC client, and uses RTM as the data channel for transcript, agent state, metrics, and error events. The Conversational AI Engine joins the same channel as the shared agent UID in [`lib/agora.ts`](lib/agora.ts) and runs the STT → LLM → TTS pipeline in Agora Cloud.

## What You Get

- browser voice client built with Next.js App Router
- RTC audio plus RTM transcript and state events
- server routes for token generation, invite, and stop
- [`AgentVisualizer`](https://agoraio-conversational-ai.github.io/agent-uikit/) for agent state and a built-in transcript panel for live turns
- per-stage latency header driven by `AGENT_METRICS`
- Agora-managed default STT, LLM, and TTS configuration

## How It Works

1. The browser requests an RTC + RTM token from `/api/generate-agora-token`.
2. The backend invites an Agora cloud agent with `/api/invite-agent`.
3. The browser joins the channel and publishes mic audio.
4. The client receives transcript, agent state, and `AGENT_METRICS` (per-stage latency) events over RTM.
5. On end, the client calls `/api/stop-conversation`, logs out RTM, and unmounts the call view so Agora React hooks clean up RTC publish/join and the local microphone track.

## Optional BYOK

The base `.env.local` contract contains only Agora credentials. If you are migrating from a supported provider, uncomment the matching snippet in [`app/api/invite-agent/route.ts`](app/api/invite-agent/route.ts) and add its variables to your local environment.

```bash
# Deepgram STT
NEXT_DEEPGRAM_API_KEY=...

# OpenAI-compatible LLM
NEXT_LLM_URL=https://api.openai.com/v1/chat/completions
NEXT_LLM_API_KEY=...

# ElevenLabs TTS
NEXT_ELEVENLABS_API_KEY=...
NEXT_ELEVENLABS_VOICE_ID=...
```

## Repo Map

- `app/api/generate-agora-token/route.ts` — issues RTC + RTM tokens
- `app/api/invite-agent/route.ts` — starts the agent session and configures the pipeline
- `app/api/stop-conversation/route.ts` — stops the agent session
- `components/LandingPage.tsx` — entry point: token fetch, RTM login, conversation lifecycle
- `components/ConversationComponent.tsx` — RTC client, transcript state, `AGENT_METRICS`, mic release
- `components/QuickstartConversationLayout.tsx` — in-call header, transcript rail, controls dock
- `components/QuickstartPipelineMetrics.tsx` — per-stage latency chips in the header
- `components/QuickstartTranscriptPanel.tsx` — live transcript rail
- `components/QuickstartPreCallCard.tsx` — pre-call hero card
- `lib/chat-completions.ts` — server-side custom LLM SSE handler used by the chat completions route
- `lib/conversation.ts` — transcript normalization and visualizer state mapping
- `AGENTS.md` — primary agent-facing guide

## Troubleshooting

- **Agent does not join or transcripts are missing:** run `agora project doctor --deep`.
- **`pnpm run doctor` fails:** run `agora project env write .env.local`, then retry.
- **Manual clone / env values:** `agora project use <your-project>` then `agora project env write .env.local`.
- **RTM login fails:** keep [`app/api/generate-agora-token/route.ts`](app/api/generate-agora-token/route.ts) on `RtcTokenBuilder.buildTokenWithRtm` — RTC-only tokens will not satisfy `rtm.login`.
- **Transcript speakers inverted:** check the `uid === "0"` remap in [`components/ConversationComponent.tsx`](components/ConversationComponent.tsx).
- **Agent never appears in channel:** ensure the shared agent UID in [`lib/agora.ts`](lib/agora.ts) is used by both the client and invite route.

## More Docs

- [docs/ai/L0_repo_card.md](./docs/ai/L0_repo_card.md)
- [docs/ai/RECIPE.md](./docs/ai/RECIPE.md)
- [AGENTS.md](./AGENTS.md)

## Contributing

Pull requests welcome — see [CONTRIBUTING.md](./CONTRIBUTING.md) for development setup and conventions.

## Security

Please do **not** open public issues for security reports. Email security@agora.io with details and reproduction steps.

## License

Released under the [MIT License](./LICENSE).

## ESP board output panel (optional)

`components/BoardSerialPanel.tsx` adds an **ESP board** button (bottom-left). It reads what an ESP board prints over its USB cable using the browser Web Serial API, so no backend is needed. Use Chrome or Edge on `http://localhost:3000`, click **ESP board**, choose the baud rate (default 115200), click **Connect board** and pick the COM port. JSON lines are shown as key/value cards; other lines are shown as raw text. Close other serial monitors first, because only one program can hold the port. Typings live in `types/web-serial.d.ts`. The rest of the app is unchanged.
