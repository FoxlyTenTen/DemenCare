# DemenCare website

The homepage at / introduces the Physical AI hackathon concept. /caregiver.html is the standalone fictional-data caregiver and patient-simulator demonstration (browser localStorage; reminders only while page is open). /voice retains the team's original Agora voice client, board serial panel and API routes without changes.

The public caregiver demonstration is NOT connected to Agora, real hardware, a shared database or clinical systems. Do not enter real patient information. The voice lab is a developer quickstart, not a personal-memory assistant. Configure Agora credentials only in an appropriately protected test environment; the original quickstart endpoints do not implement user authentication.

Build with pnpm install and pnpm build. Deploy the Next.js project using its existing vercel.json. No extra paid infrastructure is required for the static introduction and caregiver preview. No credentials are included.
