import { Link } from '@/components/ui/NavLink'
import { ArrowRight, Database, LockKeyhole, ShieldCheck, EyeOff, Mail } from 'lucide-react'
import './PrivacyPolicy.style.css'

const policySections = [
  {
    id: 'information-we-collect',
    title: 'Information we collect',
    content: (
      <>
        <p>We collect only the information needed to provide and improve Ganitam Nirmoktra:</p>
        <ul>
          <li><strong>Account information:</strong> details used by our authentication provider to identify and secure your account.</li>
          <li><strong>Questions and solutions:</strong> the problems you submit, generated responses, and saved solution history when you use those features.</li>
          <li><strong>Usage information:</strong> interactions with the service and solution-use counts, which help us understand how the platform is being used.</li>
          <li><strong>Contact information:</strong> details you choose to provide when you send us a message or ask for support.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'how-we-use-information',
    title: 'How we use your information',
    content: (
      <>
        <p>We use data primarily to analyse user interaction with Ganitam Nirmoktra. This means understanding which features are useful, identifying service problems, improving responses, and maintaining the experience you use.</p>
        <p>We may also use information to operate core features, keep your account and usage history, prevent misuse, provide support, and meet applicable legal obligations.</p>
      </>
    ),
  },
  {
    id: 'no-selling',
    title: 'We do not sell or exploit your data',
    content: (
      <>
        <p><strong>We do not sell your personal data.</strong> We do not share or use your information for advertising, user profiling for unrelated marketing, or any purpose that is separate from providing and improving Ganitam Nirmoktra.</p>
        <p>Your questions and interactions are not used as a product to sell to other people or organisations.</p>
      </>
    ),
  },
  {
    id: 'sharing',
    title: 'When information may be shared',
    content: (
      <>
        <p>We only share information when necessary to operate the service, protect users and the service, or comply with law. Service providers we rely on may process limited information to provide authentication, hosting, database, email, or AI-processing functions on our behalf.</p>
        <p>These providers process data only as needed to perform their services and are expected to protect it appropriately. We do not authorise them to sell or use it for independent advertising.</p>
      </>
    ),
  },
  {
    id: 'retention',
    title: 'Data retention and choices',
    content: (
      <>
        <p>We keep data only for as long as it is reasonably needed to provide the service, maintain account functionality, prevent abuse, analyse performance, and satisfy legal requirements.</p>
        <p>You may contact us to ask about the personal information associated with you or to request correction or deletion where applicable. Account and data removal requests are handled in line with applicable privacy requirements.</p>
      </>
    ),
  },
  {
    id: 'security',
    title: 'Security',
    content: (
      <>
        <p>We use reasonable administrative and technical safeguards to protect your information. No internet-connected service can be guaranteed completely secure, but we work to reduce risks and handle data responsibly.</p>
      </>
    ),
  },
]

const PrivacyPolicypage = () => {
  return (
    <main className="privacy-page">
      <header className="privacy-hero">
        <div className="privacy-hero-copy">
          <span className="privacy-kicker"><ShieldCheck /> your data, clearly explained</span>
          <h1>Privacy <em>Policy</em></h1>
          <p>We use your data to understand and improve your interaction with Ganitam Nirmoktra. We do not sell it or use it for unrelated purposes.</p>
          <span className="privacy-updated">Last updated: December 10, 2026</span>
        </div>

        <div className="privacy-shield" aria-hidden="true">
          <span className="privacy-shield-ring" />
          <ShieldCheck />
          <span className="privacy-shield-dot privacy-shield-dot-one" />
          <span className="privacy-shield-dot privacy-shield-dot-two" />
        </div>
      </header>

      <div className="privacy-content">
        <aside className="privacy-summary" aria-label="Privacy summary">
          <div className="privacy-summary-card">
            <span className="privacy-summary-icon"><EyeOff /></span>
            <div><strong>No sale</strong><p>Your personal data is not sold.</p></div>
          </div>
          <div className="privacy-summary-card">
            <span className="privacy-summary-icon"><Database /></span>
            <div><strong>For analysis</strong><p>Used to understand and improve interactions.</p></div>
          </div>
          <div className="privacy-summary-card">
            <span className="privacy-summary-icon"><LockKeyhole /></span>
            <div><strong>Protected use</strong><p>Shared only when service operation requires it.</p></div>
          </div>
        </aside>

        <article className="privacy-article">
          <section className="privacy-introduction">
            <span>the short version</span>
            <h2>Simple, focused, respectful.</h2>
            <p>Ganitam Nirmoktra collects and processes information so you can use our learning and problem-solving tools. We use data to analyse how people interact with the platform, maintain your account and history, and improve the quality of the service.</p>
          </section>

          {policySections.map((section) => (
            <section className="privacy-section" id={section.id} key={section.id}>
              <h2>{section.title}</h2>
              {section.content}
            </section>
          ))}

          <section className="privacy-section" id="contact-us">
            <h2>Contact us</h2>
            <p>If you have a privacy question or want to make a request about your data, contact us through the page below.</p>
            <Link className="privacy-contact-link" href="/contact">
              <Mail />
              <span>Send a privacy enquiry</span>
              <ArrowRight />
            </Link>
          </section>
        </article>
      </div>
    </main>
  )
}

export default PrivacyPolicypage