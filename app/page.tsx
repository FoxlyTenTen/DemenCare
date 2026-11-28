import Link from 'next/link';
import { HeartHandshake, Brain, CalendarClock, PhoneCall, ArrowRight, ShieldCheck, Mic, TabletSmartphone, CheckCircle2, Clock, ChevronRight } from 'lucide-react';
import styles from './demencare.module.css';

const capabilities = [
  { number: '01', icon: Brain, title: 'Personal Memory', description: 'Find familiar people, visits and appointments using caregiver-approved information. If a detail is missing or outdated, DemenCare says so.', example: '“When is my daughter coming?”' },
  { number: '02', icon: CalendarClock, title: 'Daily Guidance', description: 'Care partners set agreed meal, medication and routine reminders. The intended device presents a gentle prompt at the scheduled time.', example: '“It is time for lunch.”' },
  { number: '03', icon: PhoneCall, title: 'Caregiver Connection', description: 'Offer a clear way to reach a trusted person when more support is needed, with consent before initiating a call.', example: '“Would you like to call Sarah?”' },
];

export default function Home() {
  return (
    <div className={styles.site}>
      <header className={styles.header}>
        <div className={styles.nav}>
          <Link href="/" className={styles.brand}><span className={styles.logo}><HeartHandshake size={24} aria-hidden="true"/></span>DemenCare<span className={styles.brandDot}>.</span></Link>
          <nav className={styles.navLinks} aria-label="Main navigation">
            <a href="#about">About</a><a href="#features">How it helps</a><a href="#technology">Technology</a><a href="#faq">FAQ</a>
          </nav>
          <a className={styles.navButton} href="/caregiver.html">Caregiver portal <ArrowRight size={16} aria-hidden="true"/></a>
        </div>
      </header>
      <a className={styles.skipLink} href="#main-content">Skip to content</a>
      <main id="main-content">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}><span/> PHYSICAL AI FOR EVERYDAY CARE</span>
            <h1 id="hero-title">A familiar voice.<br/>A <em>gentler</em> day.</h1>
            <p>A touch-first, voice-enabled companion designed to support people living with early- and middle-stage dementia, and the people who care for them.</p>
            <div className={styles.actions}><a href="/caregiver.html" className={styles.primary}>Explore caregiver demo <ArrowRight size={18} aria-hidden="true"/></a><a href="/caregiver.html#patient" className={styles.secondary}>Try patient preview <ArrowRight size={16} aria-hidden="true"/></a></div>
            <div className={styles.note}><ShieldCheck size={17} aria-hidden="true"/> Hackathon prototype · Fictional data only</div>
          </div>
          <div className={styles.heroVisual} aria-label="Illustrative patient companion interface">
            <div className={styles.visualTop}><span>DESIGNED FOR FAMILIARITY</span><span className={styles.visualTag}>Device concept</span></div>
            <div className={styles.device}>
              <div className={styles.deviceCamera}/><div className={styles.screen}>
                <div className={styles.screenTop}><span><HeartHandshake size={19} aria-hidden="true"/> DemenCare</span><span>12:30 PM</span></div>
                <div className={styles.sun}>☀</div><div className={styles.greeting}>Good afternoon, Mary.</div><p>It is time for lunch.</p>
                <div className={styles.mockButton}><CheckCircle2 size={19} aria-hidden="true"/> Acknowledge</div>
                <div className={styles.mockSecondary}><Clock size={16} aria-hidden="true"/> Remind me later</div>
              </div>
            </div>
            <div className={styles.memoryCard}><span className={styles.memoryIcon}><Brain size={24} aria-hidden="true"/></span><div><strong>Sarah plans to visit at 6 PM.</strong><small>Illustrative caregiver-approved record</small></div><CheckCircle2 size={19} aria-hidden="true"/></div>
            <div className={styles.visualBottom}>Large touch controls · Optional spoken reminders</div>
          </div>
        </section>
        <section className={styles.about} id="about">
          <div className={styles.sectionLabel}>01 / OUR PURPOSE</div>
          <div><h2>Everyday uncertainty deserves a thoughtful response.</h2><p>Dementia can make it harder to remember recent information, keep track of appointments or follow familiar routines. DemenCare is designed to make trusted information and agreed routines easier to access, while respecting each person's preferences and independence.</p></div>
          <aside className={styles.quote}><HeartHandshake size={26} aria-hidden="true"/><strong>Gentle reminders.<br/>Trusted connection.</strong><p>Support the person, not just the condition.</p></aside>
        </section>
        <section className={styles.features} id="features">
          <div className={styles.sectionLabel}>02 / THREE CORE CAPABILITIES</div><h2>Designed around real daily needs.</h2>
          <div className={styles.featureGrid}>{capabilities.map(({number,icon:Icon,title,description,example})=><article className={styles.feature} key={number}><div className={styles.featureTop}><span className={styles.featureIcon}><Icon size={27} aria-hidden="true"/></span><span>{number}</span></div><h3>{title}</h3><p>{description}</p><div className={styles.example}>{example}</div></article>)}</div>
        </section>
        <section className={styles.journey} aria-labelledby="journey-title">
          <div className={styles.sectionLabel}>FROM A QUESTION TO A HUMAN CONNECTION</div>
          <h2 id="journey-title">One familiar experience, three ways to help.</h2>
          <p className={styles.journeyIntro}>Explore a fictional day with Mary. Each part of the demonstration is labelled so you can distinguish the prototype from intended hardware functionality.</p>
          <div className={styles.journeyGrid}>
            <article><span className={styles.journeyTime}>01 · ASK</span><Brain size={30} aria-hidden="true"/><h3>Remember a visit</h3><p>Ask about a family visit. The preview returns a current, approved record when one exists and explains when information is unavailable.</p><a href="/caregiver.html#patient">Try a memory question <ArrowRight size={16} aria-hidden="true"/></a></article>
            <article><span className={styles.journeyTime}>02 · RECEIVE</span><CalendarClock size={30} aria-hidden="true"/><h3>Follow a routine</h3><p>Try the sample lunch prompt, acknowledge it or postpone it. Care partners can review the recorded interaction.</p><a href="/caregiver.html#patient">Try a reminder <ArrowRight size={16} aria-hidden="true"/></a></article>
            <article><span className={styles.journeyTime}>03 · CONNECT</span><PhoneCall size={30} aria-hidden="true"/><h3>Ask for help</h3><p>Explore the request-help control. It demonstrates the intended contact flow; it does not place a real call.</p><a href="/caregiver.html#patient">Try the help preview <ArrowRight size={16} aria-hidden="true"/></a></article>
          </div>
        </section>
        <section className={styles.workflow}>
          <div><div className={styles.sectionLabel}>03 / FOR CARE PARTNERS</div><h2>Care starts with a shared plan.</h2><p>Explore the mobile-first portal, edit fictional reminder schedules and personal memory records, and see how a simulated device responds.</p><a href="/caregiver.html" className={styles.primary}>Open caregiver portal <ArrowRight size={18} aria-hidden="true"/></a></div>
          <div className={styles.steps}>{[{title:'Agree on a routine',text:'Choose reminder times and preferred prompts together.'},{title:'Keep information current',text:'Add approved facts and review their validity.'},{title:'Review interactions',text:'See acknowledgements and postponements, not proof of medication intake.'}].map((s,i)=><div className={styles.step} key={s.title}><span>{i+1}</span><div><h3>{s.title}</h3><p>{s.text}</p></div><ChevronRight size={19} aria-hidden="true"/></div>)}</div>
        </section>
        <section className={styles.technology} id="technology">
          <div className={styles.sectionLabel}>04 / THE TECHNOLOGY</div><h2>Where conversational AI meets physical AI.</h2><div className={styles.techGrid}><article><TabletSmartphone size={27} aria-hidden="true"/><h3>ESP32-Mosaico</h3><p>Target physical companion with a touchscreen, microphone and speaker. Hardware scheduling and offline behaviour require validation.</p></article><article><Mic size={27} aria-hidden="true"/><h3>Agora Conversational AI</h3><p>The team's existing browser voice quickstart is available separately for technical testing. It is not yet a validated personal-memory assistant.</p><Link href="/voice">Open voice lab <ArrowRight size={16} aria-hidden="true"/></Link></article><article><ShieldCheck size={27} aria-hidden="true"/><h3>Trusted information</h3><p>The intended backend validates approved, current records. The browser portal simulates that experience using local storage; shared cloud persistence is not connected.</p></article></div>
        </section>
        <section className={styles.faq} id="faq" aria-labelledby="faq-title">
          <div><div className={styles.sectionLabel}>05 / FREQUENTLY ASKED QUESTIONS</div><h2 id="faq-title">Built with care, explained clearly.</h2></div>
          <div className={styles.faqList}>
            {[
              {q:'Who is DemenCare designed for?',a:'The initial concept focuses on people living with early- and middle-stage dementia and their authorised care partners. The experience should be adapted to individual preferences and abilities.'},
              {q:'Can I try it without a physical device?',a:'Yes. The caregiver portal and patient preview use fictional data and work in this browser. They do not require ESP32 hardware or Agora credentials.'},
              {q:'Does an acknowledgement confirm a medication was taken?',a:'No. It confirms only an interaction with a reminder, never ingestion or completion of a meal.'},
              {q:'Will the AI invent missing personal details?',a:'The intended personal-memory design relies on approved, current records and should express uncertainty otherwise. The browser demonstration uses a deterministic lookup; the separate Agora voice lab is not yet connected to this memory store.'},
              {q:'Can I use this for real patient care?',a:'No. This is a hackathon prototype. It has no clinical validation, emergency response service or shared authenticated patient database. Use fictional information only.'}
            ].map(({q,a})=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </section>
        <section className={styles.disclaimer}><ShieldCheck size={24} aria-hidden="true"/><div><h3>Respect, safety and transparency.</h3><p>DemenCare is a prototype, not a clinically validated product. It does not diagnose dementia, restore memory, give medical advice or replace professional or family care. Use fictional data only. The browser demo must stay open for its simulated reminders; actual caregiver calls and device connectivity are not verified.</p></div></section>
      </main>
      <footer className={styles.footer}><Link href="/" className={styles.brand}><span className={styles.logo}><HeartHandshake size={22} aria-hidden="true"/></span>DemenCare<span className={styles.brandDot}>.</span></Link><p>Built for the Physical AI Hackathon Malaysia.</p><a href="#hero-title">Back to top ↑</a></footer>
    </div>
  );
}
