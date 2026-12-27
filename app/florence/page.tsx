import type { Metadata } from "next";
import Link from "next/link";
import styles from "./florence.module.css";

export const metadata: Metadata = {
  title: "Florence — Care, handled. | Tiffany Yin",
  description: "A four-hour product design challenge: an AI caregiving assistant built around trust, clarity and human control.",
};

const prototype = "https://florence-prototype-two.vercel.app/";
const palette = [
  { name: "Harbor Blue", value: "#405163" },
  { name: "Glacier Blue", value: "#6D8194" },
  { name: "Paper", value: "#F7F6F0" },
  { name: "Oat", value: "#D5D4C7" },
  { name: "Sage Gray", value: "#9EA197" },
  { name: "Ink", value: "#1C242E" },
];

function Shot({ file, alt, caption, width = 426, height = 863, eager = false }: {
  file: string; alt: string; caption?: string; width?: number; height?: number; eager?: boolean;
}) {
  return (
    <figure className={styles.shot}>
      {/* These are screenshots of the actual deployed, fictional-data prototype. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/florence/${file}.jpg`} alt={alt} width={width} height={height} loading={eager ? "eager" : "lazy"} decoding="async" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export default function FlorenceCaseStudy() {
  return (
    <main className={styles.page}>
      <header className={styles.topbar}>
        <Link href="/#work-ux-florence" className={styles.back}>← TIFFANY YIN / UI/UX STUDIO</Link>
        <a className={styles.topLink} href={prototype} target="_blank" rel="noopener noreferrer">LIVE PROTOTYPE ↗</a>
      </header>

      <article className={styles.container}>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>PRODUCT DESIGN · AGENTIC AI · DEC 2026</p>
            <div className={styles.identity}>
              <Shot file="brand" alt="Florence app icon, featuring a bespectacled polar bear, and the original Florence wordmark" width={479} height={302} eager />
            </div>
            <h1>Designing for the exhausted caregiver.</h1>
            <p className={styles.lead}>Florence is a caregiving AI agent that takes on the administrative weight of care, without taking control away from the parent.</p>
            <div className={styles.actions}>
              <a className={styles.primary} href={prototype} target="_blank" rel="noopener noreferrer">Explore the prototype ↗</a>
              <a className={styles.secondary} href="#workflow">See the care workflow ↓</a>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.windowBar}><span>florence.prototype</span><span aria-hidden="true">_ □ ×</span></div>
            <Shot file="connected" alt="The paired Florence prototype: a simulated iMessage conversation and the night-mode app home showing Flor at a lamp-lit desk" width={872} height={863} eager />
            <p className={styles.visualCaption}>One connected experience across texts and the app. Fictional data throughout.</p>
          </div>
        </section>

        <dl className={styles.metadata}>
          <div><dt>My role</dt><dd>Product &amp; visual design</dd></div>
          <div><dt>Time constraint</dt><dd>4-hour interview take-home</dd></div>
          <div><dt>Deliverables</dt><dd>Brand kit, mobile app, design system, one end-to-end workflow</dd></div>
          <div><dt>Outcome</dt><dd>Passed the exercise; advanced to the final interview round</dd></div>
        </dl>

        <section className={styles.section} id="challenge">
          <div className={styles.sectionIntro}>
            <p className={styles.eyebrow}>THE CHALLENGE</p>
            <h2>What if an AI could carry the paperwork, not the parent?</h2>
          </div>
          <div className={styles.twoCol}>
            <div>
              <p>The brief placed me in the shoes of Dana, a tired parent managing her child Sam's care. By the end of the day, she has seizure observations, medication confirmations, appointments, insurance paperwork and school coordination scattered across messages and documents.</p>
              <p>Another dashboard to maintain would defeat the purpose. In four hours, I focused on a single question: how do we turn the information Dana already has into something useful, while keeping her in charge of the decisions that matter?</p>
            </div>
            <aside className={styles.note}>
              <h3>My design priorities</h3>
              <ul>
                <li>Minimize what Dana needs to remember and read.</li>
                <li>Make agent actions, uncertainty and approvals visible.</li>
                <li>Build warmth into everyday moments, not serious medical or insurance decisions.</li>
              </ul>
              <p className={styles.small}>These priorities came from the challenge scenario and design judgment, not from a formal caregiver research study.</p>
            </aside>
          </div>
        </section>

        <section className={styles.section} id="experience">
          <div className={styles.sectionIntro}>
            <p className={styles.eyebrow}>THE EXPERIENCE</p>
            <h2>Reduce effort before adding features.</h2>
            <p>I treated iMessage as the familiar capture layer and the app as a structured place to understand, review and act. Both surfaces use one shared record in the prototype.</p>
          </div>
          <div className={styles.featureGrid}>
            <div className={styles.feature}>
              <Shot file="today" alt="Today checklist with Now medication confirmation, Next review visit one-pager, collapsed Can wait items and recent observations" />
              <div><h3>Make the next step obvious.</h3><p>Today ranks work by Now, Next and Can wait. The parent sees only the most useful actions first, with voice and typing nearby. Emergency help remains one tap away.</p></div>
            </div>
            <div className={styles.feature}>
              <Shot file="notebook" alt="Care notebook with calendar and timeline tabs, structured care entries and source information" />
              <div><h3>Turn conversation into a record.</h3><p>The Notebook organizes observations, medication confirmations and documents automatically. Every entry points back to its source and can be corrected.</p></div>
            </div>
            <div className={styles.feature}>
              <Shot file="approval" alt="School email approval showing the exact recipient, draft, status and an explicit Approve and send action" />
              <div><h3>Keep consequential actions human.</h3><p>Activity distinguishes what needs approval, what is in progress and what has been confirmed. Before sharing, Dana sees exactly who receives what and can edit or decline.</p></div>
            </div>
          </div>
        </section>

        <section className={styles.section} id="workflow">
          <div className={styles.sectionIntro}>
            <p className={styles.eyebrow}>END-TO-END WORKFLOW</p>
            <h2>From a text message to a doctor's visit.</h2>
            <p>Rather than sketching ten unrelated screens, I used one appointment-preparation scenario to show that Florence could support the full journey, from capturing an observation to preparing a shareable medical one-pager.</p>
          </div>
          <ol className={styles.steps}>
            <li><strong>Capture</strong><span>Dana texts or speaks an observation. She can check what Florence heard before saving.</span></li>
            <li><strong>Organize</strong><span>The notebook collects and links observations, dose confirmations and gaps to their sources.</span></li>
            <li><strong>Prepare</strong><span>Florence surfaces an appointment-ready summary, counts and questions for the clinician.</span></li>
            <li><strong>Verify &amp; share</strong><span>Dana inspects evidence, corrects records, previews the report and approves the recipient.</span></li>
          </ol>
          <div className={styles.workflowShots}>
            <Shot file="onepager" alt="Visit summary distinguishing recorded seizures from unconfirmed doses, and offering a read-aloud option" caption="The high-level finding and counts are readable before the full document." />
            <Shot file="source" alt="Source inspection comparing the agent's summary with the supporting records and offering Correct this record" caption="Source grounding: inspect the records behind a finding, then correct it." />
            <Shot file="share" alt="Preview of the fictional visit summary with a weekly chart and missing-record labels before continuing to review and share" caption="A report preview shows the evidence and gaps before sharing." />
          </div>
          <div className={styles.callout}>
            <h3>Uncertainty is part of the interface.</h3>
            <p>“No record” is not the same as “none reported,” and an unconfirmed dose is not counted as given. Florence reports an observed pattern, not a diagnosis or a claim that medication caused it. The language differentiates prepared, approved, submitted and confirmed, rather than using “done” for all of them.</p>
          </div>
        </section>

        <section className={styles.section} id="identity">
          <div className={styles.sectionIntro}>
            <p className={styles.eyebrow}>BRAND &amp; DESIGN SYSTEM</p>
            <h2>Quiet competence first. Warmth second.</h2>
            <p>My first instinct was to establish a capable, trustworthy care coordinator. I took inspiration from restrained Japanese stationery and editorial layout: paper-like surfaces, thin rules, generous spacing and a faint grid used only in the notebook.</p>
          </div>
          <div className={styles.brandGrid}>
            <Shot file="brand" alt="The final Florence icon and lowercase hand-drawn wordmark" width={479} height={302} caption="The original sketches informed the glasses, eye-shaped o and four-petal flower." />
            <div className={styles.systemNote}>
              <h3>A palette that feels like paper.</h3>
              <p>Harbor Blue and Ink carry readable text and important actions. The lighter accents are reserved for imagery and surfaces, not essential information.</p>
              <div className={styles.palette}>
                {palette.map((color) => <div key={color.name}><span style={{ backgroundColor: color.value }} aria-hidden="true" /><strong>{color.name}</strong><small>{color.value}</small></div>)}
              </div>
            </div>
          </div>
          <div className={styles.characterBlock}>
            <div><h3>Meet Flor, the care coordinator.</h3><p>I developed a simple bespectacled polar bear with expressive, task-specific pixel-art states. Flor can listen, think, read, write and organize; the evening desk makes a late-night check-in feel gentle. The character does not replace the actual status or action label.</p></div>
            <Shot file="character" alt="Flor character states including idle, listening, thinking, focused, reading, writing, organizing, helping, review, watering, growing, ready, evening and serious" width={1040} height={691} caption="The character system adapts to what the agent is doing, not just how it wants to feel." />
          </div>
          <div className={styles.characterBlock}>
            <div><h3>Quiet Bloom: progress with a reason.</h3><p>The flower grows from a seed to a bloom as Florence moves through genuine request states. I aimed for a mostly static interface (about 90% static), using motion sparingly to communicate meaningful changes. Denial and emergency screens stay plain and direct; reduced-motion mode changes the states without animation.</p></div>
            <Shot file="bloom" alt="Quiet Bloom: seed, sprout, growing stem, developed leaves, closed bud and open flower states; static variants for review, waiting and couldn't finish" width={1040} height={447} caption="Progress follows actual request state rather than a decorative timer." />
          </div>
          <div className={styles.rules}>
            <div><strong>Readable by default</strong><span>Atkinson Hyperlegible Next for information; Instrument Serif only for greetings. Light and night modes, scalable text and high-contrast text colors.</span></div>
            <div><strong>Actions you can trust</strong><span>One primary action per screen, 44 × 44 touch targets, status labels with icons and words rather than color alone.</span></div>
            <div><strong>Motion with restraint</strong><span>Progressive disclosure and minimal text, static interface by default, character animation only where useful.</span></div>
          </div>
          <div className={styles.actions}>
            <a className={styles.secondary} href={`${prototype}#brand`} target="_blank" rel="noopener noreferrer">Full brand kit ↗</a>
            <a className={styles.secondary} href={`${prototype}#system`} target="_blank" rel="noopener noreferrer">Design system ↗</a>
          </div>
        </section>

        <section className={styles.section} id="outcome">
          <div className={styles.sectionIntro}>
            <p className={styles.eyebrow}>REFLECTION</p>
            <h2>Four hours, one complete story.</h2>
          </div>
          <div className={styles.twoCol}>
            <div>
              <p>I scoped the challenge around a parent at the end of a long day, then iterated on information architecture, brand expression and safety-critical states. AI-assisted visual exploration and prototyping helped me move quickly; I used the time to make the product decisions coherent across the experience.</p>
              <p>The take-home passed and I was invited to the final interview round. The result is a clickable, simulated prototype with fictional data, not a deployed healthcare product or a validated clinical tool.</p>
            </div>
            <aside className={styles.note}>
              <h3>What I would test next</h3>
              <p>With more time, I'd observe caregivers using the task flow and measure how easily they find the next action, distinguish no record from no event, verify a summary's sources and understand what will be shared. I'd also ask care professionals to review the usefulness of the one-pager.</p>
            </aside>
          </div>
          <div className={styles.actions}>
            <a className={styles.primary} href={prototype} target="_blank" rel="noopener noreferrer">Walk through Florence ↗</a>
            <Link className={styles.secondary} href="/#work-ux-florence">Back to my work ↑</Link>
          </div>
        </section>
      </article>
      <footer className={styles.footer}><Link href="/">Tiffany Yin</Link><span>Product-minded designer</span></footer>
    </main>
  );
}
