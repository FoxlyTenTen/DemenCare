# DemenCare website

| Route | What it is |
| --- | --- |
| `/` | Introduction to the Physical AI hackathon concept. |
| `/voice` | **Mak's device station.** Agora voice session with the DemenCare agent, the device screen mirror (`components/demencare/DeviceView.tsx`) and the ESP board panel. Run it on the laptop/tablet next to the ESP-Mosaico. |
| `/caregiver` | **Live caregiver portal** connected to the DemenCare backend: edit approved facts, send reminders, see responses and repeated questions, print photo memory cards, answer calls (Agora RTC). |
| `/caregiver.html` | Standalone fictional-data simulator (browser localStorage only; not connected to Agora, the backend or the device). |

The live flow (`/voice` + `/caregiver` + the Mosaico IDEA) uses the DemenCare backend in `lib/demencare/` and the API routes under `app/api/demencare` and `app/api/mcp`. Its data is fictional and held in server memory; restart clears it. See the README for setup, `DEMENCARE_PUBLIC_URL` (public tunnel for agent tools and the device) and `device/IDEA_BRIEF.md` for the device protocol.

Do not enter real patient information. The API routes do not implement user authentication; run them only in a protected test environment.

Build with pnpm install and pnpm build. Deploy the Next.js project using its existing vercel.json. No credentials are included.
