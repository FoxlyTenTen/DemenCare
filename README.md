# DementCare

**A physical, conversational memory and daily-support companion for people living with dementia.**

DementCare combines an ESP32-Mosaico device, a mobile-first caregiver portal, Agora Conversational AI, proactive reminders, approved personal information and an optional on-demand Familiar Face Assist.

> **Project status:** Hackathon prototype. This README describes the proposed application structure and the Agora Next.js starting point. Features such as the DementCare database, reminder scheduler, ESP32 firmware, face matching and consent workflow still require implementation and testing.

## 1. Product modules

### ESP32-Mosaico device

- Displays scheduled medication, meal, routine and appointment reminders.
- Accepts simple touch responses such as **Acknowledge**, **Remind me later** and **Call for help**.
- Provides optional spoken prompts and conversational interaction.
- Provides an optional camera capture flow for Familiar Face Assist, activated only when the person asks.
- Synchronises reminder schedules and response events with the DementCare backend where supported.

### Mobile-first caregiver portal

Authorised caregivers use the website to:

- Manage the person's profile and trusted contacts.
- Create, edit, pause and delete reminders.
- Configure medication, meal, daily routine and appointment schedules.
- Review acknowledgement, postponement and no-response events.
- Manage consent and voluntarily enrolled trusted faces.
- Check device connectivity and last schedule-sync time.

The portal is an administration interface. It must not remain open for the ESP32-Mosaico's scheduled reminders to trigger.

### Personal Memory

- Retrieves caregiver-approved facts about people, relationships, visits, appointments and routines.
- Uses source and update timestamps for time-sensitive information.
- Says when information is missing, stale or conflicting instead of inventing an answer.

### Familiar Face Assist

- Off by default.
- Activated by a large **Who is this?** button or an optional voice request.
- Captures one still image and compares it only with voluntarily enrolled, authorised trusted people.
- Uses a model-specific threshold and top-two candidate separation check.
- Returns **unknown** when the result is uncertain; it does not identify strangers or continuously scan the room.
- Deletes the captured image after matching by default, subject to the agreed processing design and consent.

## 2. Technical architecture

The supplied Agora README is the starting point for the **browser-based voice-agent client**:

1. The browser requests a combined RTC + RTM token from the Next.js server.
2. The Next.js server invites an Agora cloud agent.
3. The browser joins the RTC channel and publishes microphone audio.
4. The browser receives transcript, agent state, metrics and error events over RTM.
5. On end, the browser calls the server route to stop the cloud agent and cleans up RTC/RTM resources.

The Agora cloud agent runs the STT → LLM → TTS pipeline.

### Important separation

The supplied Agora Next.js quickstart is a **browser client**. It does not provide:

- ESP32-Mosaico device firmware or an ESP32 RTC client.
- DementCare's patient/caregiver database.
- Reminder CRUD, scheduling or offline device execution.
- Trusted-face enrolment or face-recognition models.
- Biometric consent, retention and deletion controls.

The Mosaico needs a separately verified device-side integration. If the native device voice path is not available during the hackathon, a laptop/browser gateway may be used as a disclosed fallback. Do not describe a gateway as native on-device Agora.

## 3. Prerequisites for the Agora Next.js starter

The uploaded Agora quickstart README specifies:

- Node.js 22 or newer
- pnpm
- Agora CLI

Install and authenticate the Agora CLI:

### macOS / Linux

```bash
curl -fsSL https://raw.githubusercontent.com/AgoraIO/cli/main/install.sh | sh -s -- --add-to-path
agora --help
agora login
```

### Windows PowerShell

```powershell
irm https://dl.agora.io/cli/install.ps1 | iex
agora --help
agora login
```

## 4. Scaffold the browser voice client

Use the Agora Next.js template as the starting point:

```bash
agora init dementcare --template nextjs
cd dementcare
pnpm install
pnpm dev
```

Open `http://localhost:3000` and test **Start conversation**.

If the agent does not join or transcripts do not appear, run:

```bash
agora project doctor --deep
```

If the team is working from a clone of the Agora quickstart repository instead:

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

## 5. Agora environment variables

The supplied quickstart documents the following required variables:

| Variable | Where it is used | Rule |
|---|---|---|
| `NEXT_PUBLIC_AGORA_APP_ID` | Browser and server configuration | App ID is public configuration. |
| `NEXT_AGORA_APP_CERTIFICATE` | Next.js server only | **Never expose in browser code or client-side bundles.** |

The quickstart's default agent configuration uses Agora-managed STT, LLM and TTS, so extra provider API keys are not required for the base setup.

Do not commit `.env.local` or credentials to source control.

## 6. Next.js / Agora quickstart integration points

The uploaded README identifies these main files:

| File | Role in the voice client |
|---|---|
| `app/api/generate-agora-token/route.ts` | Issues combined RTC + RTM tokens |
| `app/api/invite-agent/route.ts` | Starts the Agora cloud agent |
| `app/api/stop-conversation/route.ts` | Stops the agent session |
| `components/LandingPage.tsx` | Starts the conversation and manages lifecycle |
| `components/ConversationComponent.tsx` | RTC client, transcript state, agent metrics and microphone cleanup |
| `components/QuickstartTranscriptPanel.tsx` | Displays live transcript |
| `components/QuickstartPipelineMetrics.tsx` | Displays per-stage pipeline latency |

Keep the server routes and token-generation boundaries when adapting the starter. Add DementCare-specific UI and APIs around them rather than moving the App Certificate into client code.

## 7. DementCare application modules to build

These are project modules to add; they are **not included automatically** in the Agora starter.

### Caregiver and profile APIs

- Caregiver sign-in and role-based profile access.
- Secure device pairing.
- Person profile and trusted-contact management.

### Reminder APIs and scheduler

- Create, read, update, pause and delete reminder schedules.
- Validate local time, time zone and recurrence.
- Send upcoming schedules to the paired ESP32-Mosaico where supported.
- Receive acknowledgement, postpone and no-response events.
- Show last successful device sync.

### Personal Memory retrieval

- Store approved facts with source and update time.
- Retrieve only the relevant facts for a question.
- Return missing, stale or conflicting status explicitly.

### Familiar Face Assist

- Trusted-person enrolment with appropriate consent.
- Secure template storage and access control.
- On-demand single-image capture.
- Face-quality check, matching threshold and top-two gap rule.
- `match`, `uncertain` and `unknown` outcomes.
- Default deletion of the captured image after matching.

## 8. Reminder behaviour

Caregivers configure reminders in advance. At the due time, the device should initiate the prompt without requiring the person to open an app or ask first.

For medication reminders:

- Use a schedule entered or verified by an authorised caregiver from existing care instructions.
- Acknowledge/postpone records describe interaction with the reminder only.
- Do not claim that acknowledgement proves medication was taken.
- Do not advise taking another dose, skipping a dose or changing instructions.

Where supported, cache upcoming reminders on the device and trigger them locally. The actual offline behaviour, device clock and time-zone handling must be tested on the chosen ESP32 firmware.

## 9. Familiar Face Assist behaviour

Familiar Face Assist is opt-in and on-demand:

1. The person selects **Who is this?** or uses the optional voice command.
2. The camera indicator turns on and one still image is captured.
3. The service checks image quality and compares only with enrolled trusted people.
4. The system accepts a match only when the model-specific threshold and top-two separation rule both pass.
5. Otherwise it returns **uncertain** or **unknown** and does not guess.

A similarity score is not automatically a calibrated probability of identity. Select and calibrate thresholds for the actual model and camera conditions. Obtain appropriate privacy/legal review before real-world biometric processing.

## 10. Quality checks

The supplied quickstart lists these commands:

```bash
pnpm run lint
pnpm run typecheck
pnpm run doctor
pnpm run verify:api
pnpm run build
pnpm run verify
```

Run `pnpm run verify` before shipping changes.

## 11. Hackathon build order

1. Get the Agora browser voice quickstart running with the team's Agora project.
2. Build the caregiver portal and basic profile/schedule APIs.
3. Implement reminder schedule creation and validation.
4. Prove schedule sync and a time-triggered reminder on the Mosaico.
5. Add reminder acknowledgement/postponement reporting.
6. Ground voice responses in approved sample personal facts.
7. Test caregiver RTC handoff.
8. Attempt Familiar Face Assist only after camera compatibility, capture and matching pipeline are proven.

## 12. Hardware and integration risks

- Confirm the exact ESP-Mosaico board revision and camera expansion compatibility.
- The Agora Next.js quickstart does not run on ESP32-Mosaico.
- The hackathon workshop material warns that installing Agora device firmware replaces standard ESP-Mosaico firmware and disables Vibe Mode / IDEA Run while installed. Verify and back up firmware before changing it.
- Test device-side audio, RTC and reminder scheduling as early technical spikes.
- If a browser/laptop gateway is used, disclose it clearly in the demo.

## 13. Demo data and privacy

Use fictional names, family relationships, appointments, medication schedules and face images for the hackathon demo. Restrict profile access, protect credentials, avoid continuous audio/video capture, and make camera activation visible. Do not use real patient or biometric data without an appropriate consent and governance process.
