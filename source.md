# Physical AI Hackathon Malaysia — Reference Pack (Agora × ESP-Mosaico)

> Source-of-truth notes compiled from the participant handbook, official Agora/Espressif docs and repos, and winner research. Use this as context for building and pitching.

---

## 1. Event Overview
- **Theme:** Conversational AI meets Physical AI
- **Partners:** Agora, Espressif, AWS, Gemok
- **Build with:** Agora Conversational AI and/or RTC + ESP32-Mosaico device kit
- **Choose exactly ONE track** at submission (cannot change after deadline). Compete only vs finalists in your track; top finalist per track wins.

### Tracks
| Track | Question |
|---|---|
| Social Impact | How can Physical AI help people, communities or the environment? (safer, easier, more accessible, more sustainable) |
| Best Innovation | What new possibilities appear when combining Physical AI, Conversational AI and hardware? |
| Best Human-AI Experience | How can talking to intelligent devices feel natural, intuitive and useful? (understand context, respond naturally — beyond simple commands) |

### Submission (required)
Repo, README, demo video, architecture overview, **Agora explanation** (how Agora is used).

---

## 2. Judging Rubric (same 6 criteria for every track, total 100%)
**Round 1:** demo video, README, architecture overview, repository.
**Round 2:** live pitch, live demo, Q&A.
**Judges rate what is SHOWN, not what is claimed.**

| Weight | Criterion | Meaning |
|---|---|---|
| 25% | Physical AI & Technical Execution | AI, software and devices that sense, respond or act in the real world, built well |
| 15% | Integration & Use of Agora | Agora Conversational AI and/or RTC is CENTRAL to the experience |
| 15% | Functionality & Reliability | Works end to end with little manual help |
| 15% | Innovation & Creativity | Original idea or unexpected mix of technologies |
| 15% | Social Impact & Real-World Value | Real problem, clear users, clear benefit |
| 15% | Presentation & Demo | Clear story, explained well, strong demo |

**Implications:** device must sense AND act (not a chatbot in a box); Agora must be core (ConvoAI + RTC ideal); no Wizard-of-Oz; deterministic state machine; backup video.

---

## 3. Official Resource Links
| Resource | Link | What it is |
|---|---|---|
| Agora Docs | https://docs.agora.io/en/ | Official docs |
| Agora Docs AI index | https://docs.agora.io/llms.txt | Machine-readable doc index (ConvoAI guides, API, SDK refs) |
| Agora Console | https://console.agora.io | Create project → get APP_ID + APP_CERTIFICATE (enable App Certificate under Project Security) |
| Agora Skills | https://docs.agora.io/en/introduction/agora-skills | Instruction files for AI coding assistants (`npx skills add AgoraIO/skills`) |
| Agora Recipes | https://recipes.agora.io/ | 130+ open-source voice AI / RTC projects (incl. M5Stack StickS3 voice agent) |
| Voice Agent Samples | https://github.com/AgoraIO-Conversational-AI/agent-samples | simple-backend (Python), react-voice-client, avatar client, no-backend HTML client |
| Custom LLM server | https://github.com/AgoraIO-Conversational-AI/server-custom-llm | OpenAI-compatible proxy: tool calling, memory, RAG (Python/Node/Go) |
| Agents SDK – Python | https://github.com/AgoraIO/agora-agents-python | `pip install agora-agents` |
| Agents SDK – TS | https://github.com/AgoraIO/agora-agents-ts | `npm install agora-agents` |
| Agents SDK – Go | https://github.com/AgoraIO/agora-agents-go | Go version |
| Agora CLI | https://github.com/AgoraIO/cli | CLI source + install docs |
| ESP-Mosaico | https://mosaico.ai/en | Board hub: guide, hardware, IDEA center, firmware |
| Mosaico firmware/recovery | https://mosaico.ai/en/firmware | Firmware update / recovery |
| Mosaico MyBot demo | https://github.com/qiuyanli1990/mosaico-BotStation | ESP-IDF firmware: Mosaico ↔ Agora Bot Station voice agent |
| MyBot / BotStation web | https://mybot.sg3.agoralab.co/ | Bot Station web (pair device with 6-digit code) |
| Submission platform | https://hackathon.convoai.club/sign-in | Submit project, public project page |

---

## 4. Agora Agents SDK — Concepts
Server-side library to configure, deploy and manage real-time conversational AI voice agents inside an Agora channel. Loop:
1. **Ears (ASR/STT):** transcribes user speech
2. **Brain (LLM):** understands context, generates response
3. **Mouth (TTS):** speaks response back into the call

- Builder: `.withStt()` / `.withLlm()` / `.withTts()` (TS) or `.with_stt()` etc. (Python); or `.withMllm()` for realtime multimodal (OpenAI Realtime, Gemini Live, Vertex AI, xAI Grok).
- Client auto-generates REST auth + RTC tokens from appId + appCertificate.
- Agora-managed models need no vendor key; BYOK supported.
- AI Studio `pipelineId` can supply base config.
- TS tool calling flag: `advancedFeatures: { enable_tools: true }`.

### Minimal TS example
```ts
import { AgoraClient, Agent, Area, DeepgramSTT, ExpiresIn, MiniMaxTTS, OpenAI } from 'agora-agents';
const client = new AgoraClient({ area: Area.US, appId: process.env.AGORA_APP_ID!, appCertificate: process.env.AGORA_APP_CERTIFICATE! });
const agent = new Agent({ client })
  .withStt(new DeepgramSTT({ model: 'nova-3', language: 'en' }))
  .withLlm(new OpenAI({ model: 'gpt-4o-mini',
    systemMessages: [{ role: 'system', content: 'You are a concise voice assistant.' }],
    greetingMessage: 'Hi! How can I help?' }))
  .withTts(new MiniMaxTTS({ model: 'speech_2_6_turbo', voiceId: 'English_captivating_female1' }));
const session = agent.createSession({ name: `conversation-${Date.now()}`, channel: `demo-channel-${Date.now()}`,
  agentUid: '123456', remoteUids: ['*'], expiresIn: ExpiresIn.hours(1) });
await session.start();
```

---

## 5. Setup Commands (Windows, PowerShell 7)
> Don't work inside OneDrive (node_modules sync issues). Use e.g. `C:\dev`.

```powershell
# Prereqs
winget install --id Microsoft.PowerShell --source winget
winget install OpenJS.NodeJS.LTS
winget install Git.Git
winget install --id Cloudflare.cloudflared

# Agora CLI (needs PowerShell 7+; npm distribution is paused — don't use npm)
irm https://dl.agora.io/cli/install.ps1 | iex
agora --help
agora login            # keep terminal open until success (OAuth callback hits localhost)

# Voice AI agent quickstart (default nextjs template)
mkdir C:\dev; cd C:\dev
agora init my-agent --template nextjs
cd my-agent
npm install
agora project env write server/.env.local
npm install agora-agents
npm run dev            # open localhost link, allow mic, talk

# Other useful
agora quickstart list
agora recipes list
agora init my-tools --recipe tool-calling
agora init my-video --template nextjs --scenario video-call   # plain RTC video call (no AI) — good base for caregiver page
agora init my-x --template nextjs --add-agent-rules claude    # write AI-assistant rules into project
npx skills add AgoraIO/skills
```

`agora init` flags: `--project <name|id>` reuse project, `--new-project`, `--recipe <slug>`, `--scenario <id>`, `--template <id>`, `--feature rtc|rtm|convoai`, `--add-agent-rules cursor|claude|windsurf`, `--dir`.

---

## 6. Custom Backend (agent "brain" with tools) — server-custom-llm
- Sits between Agora ConvoAI Engine and the LLM provider. Handles tool execution, memory, RAG, message transformation.
- Ports: Python 8100 (FastAPI), Node 8101 (Express; also RTM, audio subscriber, Thymia voice biomarkers), Go 8102.
- Endpoints: `/chat/completions` (tools, streaming), `/rag/chat/completions`, `/audio/chat/completions`.
- Tool calling: detects `tool_calls`, executes locally, feeds results back (up to 5 passes). Add tool = OpenAI function schema + handler `(appId, userId, channel, args) -> str` + register in `tools.py/js/go`.
- Memory: on by default, keyed `appId:userId:channel`, trims to 75 msgs at 100, clears after 24h idle.
- Env: `LLM_API_KEY` (required), `LLM_BASE_URL` (default OpenAI), `LLM_MODEL` (default gpt-4o-mini).
- **Agora cloud can't reach localhost → expose via tunnel.**

```powershell
git clone https://github.com/AgoraIO-Conversational-AI/server-custom-llm.git
cd server-custom-llm\python
pip install -r requirements.txt
$env:LLM_API_KEY = "sk-..."
python custom_llm.py                       # check http://localhost:8100/docs
cloudflared tunnel --url http://localhost:8100
```
Agent config:
```json
"llm": { "url": "https://xxxx.trycloudflare.com/chat/completions", "api_key": "<llm-key>", "model": "gpt-4o-mini" }
```

---

## 7. Hardware Kit (what we actually have)
**Core unit (ESP-Mosaico, ESP32-S31):** RISC-V 320 MHz, 16 MB PSRAM, Wi-Fi 6, BT 5.4, Zigbee/Thread; 2.16" 480×480 touchscreen; **microphone** (ES8311 codec); **3 W amp + speaker**; **BMI270 6-axis IMU** (accel+gyro); 2× BMM150 magnetometers; **vibration motor**; Power / Function / BOOT buttons; USB-C (power, charge, programming); 65 mAh battery (tiny — use USB power/power bank).

**Module-Interaction (top board):** GL5506 **light sensor (LDR)**, AS312 **PIR motion sensor**, **IR emitter** (NEC 38 kHz), **6× WS2812 RGB LEDs**, **2× touch/key pads**. Fits left or right 2×10P slot.

**Camera module:** OV3640 / SC101IOT, used at 1024×768. Plugs into LEFT side; rotate lens to focus.

**NOT in kit:** temperature, humidity, heart-rate / SpO2 sensors.

**Connectivity:** runs wireless (Wi-Fi to Agora/backend). Flashing = USB-C data cable.

---

## 8. Mosaico MyBot / BotStation Firmware
- ESP-IDF firmware running Agora MyBot Device API flow on Mosaico ESP32-S31.
- Bot Station issues 6-digit pairing code → binds device to agent → starts conversation → returns RTC channel.
- Audio: 48 kHz 16-bit mono Opus both ways (duplex WHIP); software AEC via ESP-SR.
- UI: status bulb (listening/thinking/speaking/error/connecting), Stop/Start/Retry, volume, brightness, Wi-Fi setup on touchscreen, transcript view, battery %; physical AI button GPIO 7.
- Docs are macOS/bash only → on Windows use **WSL + usbipd**.
- Pinned ESP-IDF 6.2.0 (commit 7b9cc1ac…) — don't substitute.
- Flashing replaces factory firmware → know recovery first (mosaico.ai/en/firmware; Boot + Power buttons for update mode).

```bash
# Windows prep (admin PowerShell): wsl --install -d Ubuntu ; winget install usbipd
# usbipd list ; usbipd bind --busid X-Y ; usbipd attach --wsl --busid X-Y --auto-attach
sudo apt install -y git python3 python3-pip python3-venv cmake ninja-build
git clone https://github.com/qiuyanli1990/mosaico-BotStation.git && cd mosaico-BotStation
python3 scripts/bootstrap.py --install-idf
cp sdkconfig.local.example sdkconfig.local     # fill CONFIG_MYBOT_* keys; never commit
bash scripts/idf.sh --preview set-target esp32s31
bash scripts/idf.sh build
bash scripts/idf.sh -p /dev/ttyACM0 flash      # board in download mode
bash scripts/idf.sh -p /dev/ttyACM0 monitor --no-reset   # exit Ctrl+]
```
Re-pair: clear `device_token` in `bot_station` NVS namespace.

---

## 9. Testing Order
1. Browser agent (nextjs quickstart) → tune prompt/voice/tools fast
2. Backend alone → `localhost:8100/docs` or POST `/chat/completions`
3. Board sensors via serial logs (PIR, LDR, IMU values)
4. End-to-end wireless; firmware POSTs sensor events to backend → shows on web dashboard (wireless debug + demo view)
- Fallback: if native device audio fails, laptop handles voice; board = sensors + LEDs + haptics (state this honestly in demo).

---

## 10. Candidate Solutions (all sensors already on kit)

### A. CareLink Night — evidence-based night companion (Social Impact)
Older adult wakes confused at night → **PIR + dark (LDR)** detected → warm **LED path light** → agent reorients calmly (recorded family clip first) → asks need (bathroom/water/help) → "help" / **shake (IMU)** / **SOS touch pad** / no answer → caregiver joins live via **Agora RTC** → morning night-log.
- States: READY(night) → CHECK_IN → OK→READY | HELP/timeout→ALERTING → CONNECTED → CLOSED. Manual SOS bypasses AI.
- Agent tools: `play_family_message()`, `set_path_light(color)`, `log_event(type)`, `alert_caregiver()`, `end_checkin()`.
- Guardrails: agent returns only OK/HELP/UNKNOWN; no medical advice; no promise of rescue; deterministic escalation; no camera in bedroom.
- Evidence: FAVoR RCT (Munro et al., Am J Crit Care 2025; 178 ventilated ICU adults) — hourly scripted family-voice reorientation reduced delirium, dose-dependent; pilot showed family voice > non-family voice. HELP (Inouye, NEJM 1999; 852 pts) — delirium 9.9% vs 15.0%; meta-analysis OR 0.47. Targets sleep, cognitive impairment, hearing, vision, dehydration, immobility.

### B. CueBridge (upgraded) — communication & transition companion for autistic students (Best Human-AI Experience)
Large touch cards ("I need a break", "Too noisy", "Explain again", "I need help") → AI drafts message → student approves/edits/cancels → send to chosen support person.
Physical upgrades (sense environment, never infer emotion): mic sound-level (no recording) offers "too noisy" card; LDR offers "too bright"; **RGB LEDs = discreet break light**; **vibration = silent transition countdown**; **touch pad hold = eyes-free break request**; **IMU face-down = quiet mode**.
Agora central: "Explain the change" voice agent with schedule context (repeat, slower, interruptible); tools `draft_message()`, `send_to_support_person()`; optional RTC to support person with approval.
Risk: custom ESP32 UI → extend BotStation UI; fallback to web UI + device as physical layer.

### Rejected / caution
- ThermoGuard (heat stress): needs SHT31 + MAX30102 — not in kit; weak Agora use.
- Plain fall detection: common at hackathons.

---

## 11. Winner Patterns (global research)
- Voice is the only practical interface (hands busy / low literacy / speech impairment): ORION (Gemini Live grand prize, voice surgical co-pilot), Dawai Dost (IIT Madras 1st, voice prescription companion + red button to doctor), Second Voice (OpenAI Build Week 1st, pick/edit before speaking).
- Voice + physical action + spoken confirmation: drone-copilot (Gemini Live category winner), Scrub (voice robot scrub tech), Mira (Agora, top-5 Physical AI track).
- Mic as sensor: Timbre (Penn AI Hackathon winner, 60-s Parkinson's voice screen), JohnKeats.AI (tone/pacing → empathy).
- Agentic + guardrails: Pulse (listens to room, deterministic workflow, asks to confirm when unclear), AirBridge (local policy layer verifies hardware actions), Done (acts only when all safety rules pass), Team Mizan (hands call to human on hardship signals).
- Lessons: LLM for understanding, deterministic code for actions; confirm or hand off when uncertain; force real tool calls (model may claim an action without calling the tool); physical demos are fragile — rehearse in venue, record backup video early.

---

## 12. Demo & Pitch Checklist
- Story (20s) → live device demo, uncut (2 min) → architecture (20s)
- README: problem/user, features, setup, hardware list, limitations
- Architecture: Mosaico ↔ Agora RTC ↔ ConvoAI (STT/LLM/TTS) ↔ custom LLM backend (tools) ↔ caregiver/teacher web (RTC)
- "How we use Agora" section naming each product + why
- Clean repo: firmware/, server/, web/, `.env.example`, no secrets
- Honest limitations: not a medical device; screening/support aid only; synthetic data; consent; no continuous recording