import { useState } from 'react'
import Button from './components/shared/Button'
import Card from './components/shared/Card'

const NAV_LINKS = ['About Me', 'Skills', 'Project', 'Contact Me']
const SOCIALS = ['f', 'r', 't', 'd']

const SKILLS = ['Git', 'Javascript', 'Sass/Scss', 'Nest.Js', 'Storybook', 'Nest.Js', 'Git', 'Storybook', 'Socket.Io', 'Sass/Scss']

const EXPERIENCE = [
  { role: 'Lead Software Engineer at Google', date: 'Nov 2019 - Present', desc: "As a Senior Software Engineer at Google, I played a pivotal role in developing innovative solutions for Google's core search algorithms." },
  { role: 'Software Engineer at Youtube', date: 'Jan 2017 - Oct 2019', desc: 'At Youtube, I served as a Software Engineer, focusing on backend systems for the social media platform.' },
  { role: 'Junior Software Engineer at Apple', date: 'Jan 2016 - Dec 2017', desc: 'During my tenure at Apple, I held the role of Software Architect, shaping mission-critical software projects.' },
]

const PROJECTS = [
  { num: '01', title: 'Crypto Screener Application' },
  { num: '02', title: 'Euphoria – Ecommerce (Apparels) Website Template' },
  { num: '03', title: 'Blog Website Template' },
]

const TESTIMONIALS = [
  { name: 'Evren Shah', role: 'Designer' },
  { name: 'Flora Sheen', role: 'Designer' },
  { name: 'Evren Shah', role: 'Designer' },
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <header className="navbar container">
        <div className="navbar__logo">
          <span className="navbar__logo-dot" />
          Personal
        </div>

        <nav className="navbar__links">
          {NAV_LINKS.map((l) => <a key={l} href="#">{l}</a>)}
        </nav>

        <div className="navbar__cta" style={{ display: menuOpen ? undefined : undefined }}>
          <Button variant="solid">Resume ⭳</Button>
        </div>

        <button className="navbar__burger" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>

        {menuOpen && (
          <div className="navbar__mobile-menu">
            {NAV_LINKS.map((l) => <a key={l} href="#">{l}</a>)}
            <Button variant="solid">Resume ⭳</Button>
          </div>
        )}
      </header>

      <section className="hero container">
        <div>
          <h1 className="hero__title">
            Hello I'am <b>Flora Sheen.</b><br />
            Frontend <span className="text-outline">Developer</span><br />
            Based In <b>India.</b>
          </h1>
          <p className="hero__desc">
            I'm Flora Sheen Lorem Ipsum is simply dummy text of the printing and
            typesetting industry, standard ever since the 1500s.
          </p>
          <div className="hero__socials">
            {SOCIALS.map((s) => <Button key={s} variant="icon">{s}</Button>)}
          </div>
        </div>
        <div className="hero__image"></div>
      </section>

      <section className="container section-pad">
        <h2 className="section-title">My <span>Skills</span></h2>
        <div className="grid-2">
          {SKILLS.map((s, i) => (
            <Card key={i} darkOnHover center>
              <div className="card__icon">{s.slice(0, 2).toUpperCase()}</div>
              <span style={{ fontWeight: 600, fontSize: 14 }}>{s}</span>
            </Card>
          ))}
        </div>
      </section>

      <section className="section-dark">
        <div className="container section-pad">
          <h2 className="section-title">My <span>Experience</span></h2>
          <div className="experience-list">
            {EXPERIENCE.map((e, i) => (
              <div key={i} className={`experience-item ${i % 2 === 1 ? 'experience-item--alt' : ''}`}>
                <p style={{ fontWeight: 600, margin: '0 0 4px' }}>{e.role}</p>
                <p style={{ fontSize: 12, color: '#999', margin: '0 0 10px' }}>{e.date}</p>
                <p style={{ fontSize: 14, color: '#ccc', lineHeight: 1.7, margin: 0 }}>{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about container">
        <div className="about__image"></div>
        <div>
          <h2 className="section-title" style={{ textAlign: 'left' }}>About <span>Me</span></h2>
          <p>I'm a passionate, self-proclaimed designer who specializes in full stack development (React.js & Node.js).</p>
          <p>I began my journey as a web developer in 2015, and since then I've continued to grow and evolve, learning the latest technologies.</p>
          <p>When I'm not in full-on developer mode, you can find me on twitter or indie hacker, following early startups.</p>
        </div>
      </section>

      <section className="section-dark">
        <div className="container section-pad project-list">
          <h2 className="section-title">My <span>Projects</span></h2>
          {PROJECTS.map((p, i) => (
            <div key={p.num} className={`project-item ${i % 2 === 1 ? 'project-item--reverse' : ''}`}>
              <div className="project-preview"></div>
              <div>
                <p style={{ fontSize: 22, fontWeight: 700, margin: '0 0 8px' }}>{p.num}</p>
                <h3 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 12px' }}>{p.title}</h3>
                <p style={{ fontSize: 14, color: '#999', lineHeight: 1.7, maxWidth: 440, marginBottom: 16 }}>
                  I'm Flora Sheen Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                </p>
                <Button variant="icon">↗</Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container section-pad">
        <h2 className="section-title">My <span>Testimonial</span></h2>
        <div className="grid-3">
          {TESTIMONIALS.map((t, i) => (
            <Card key={i} darkOnHover center>
              <div className="testimonial-avatar" />
              <p className="card__muted">
                I recently had to jump on 10+ different calls across eight different countries to find the right owner.
              </p>
              <div className="testimonial-line" />
              <p style={{ fontWeight: 700, margin: 0 }}>{t.name}</p>
              <p className="card__muted">{t.role}</p>
            </Card>
          ))}
        </div>
      </section>
      <section className="contact container">
        <Card>
          <form style={{ display: 'flex', flexDirection: 'column', gap: 14 }} onSubmit={(e) => e.preventDefault()}>
            <input className="contact__field" placeholder="Your name" />
            <input className="contact__field" type="email" placeholder="Email" />
            <input className="contact__field" placeholder="Your website (If exists)" />
            <textarea className="contact__field" rows={4} placeholder="How can I help?*" />
            <Button variant="solid" type="submit">Get In Touch</Button>
            <div style={{ display: 'flex', gap: 10 }}>
              {SOCIALS.map((s) => <Button key={s} variant="icon" type="button">{s}</Button>)}
            </div>
          </form>
        </Card>

        <div>
          <h2 className="contact-title">
            Let's <span className="highlight">talk</span> for<br /><b>Something special</b>
          </h2>
          <p style={{ fontSize: 14, color: 'var(--gray)', maxWidth: 380, marginBottom: 24 }}>
            I seek to push the limits of creativity to create high-engaging, user-friendly, and memorable interactive experiences.
          </p>
          <p style={{ fontWeight: 700, margin: '4px 0' }}>Youremail@gmail.com</p>
          <p style={{ fontWeight: 700, margin: '4px 0' }}>1234567890</p>
        </div>
      </section>

      <footer className="section-dark">
        <div className="container footer-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
            <span className="footer-dot" />
            Personal
          </div>
          <div style={{ color: '#aaa' }}>
            <p style={{ margin: 0 }}>@ 2019-2023 Personal</p>
            <p style={{ margin: 0 }}>Made In Figma</p>
          </div>
        </div>
      </footer>
    </>
  )
}
