import { useEffect, useState } from 'react'
import photo from './assets/jepie.png'
import { profile, games, skills, timeline, contacts } from './data.js'

const LUAU = `local EGGS = {
  Common    = { weight = 70, pets = { "Dog", "Cat" } },
  Rare      = { weight = 25, pets = { "Fox", "Owl" } },
  Legendary = { weight = 5,  pets = { "Dragon" } },
}

local rng = Random.new()

local function rollRarity()
  local total = 0
  for _, egg in EGGS do total += egg.weight end
  local pick = rng:NextNumber(0, total)
  for rarity, egg in EGGS do
    pick -= egg.weight
    if pick <= 0 then return rarity, egg end
  end
end

HatchRemote.OnServerInvoke = function(player)
  if not Currency.Spend(player, EGG_PRICE) then return nil end
  local rarity, egg = rollRarity()
  local pet = egg.pets[rng:NextInteger(1, #egg.pets)]
  Inventory.Add(player, pet, rarity)   -- saved via DataStore
  return pet, rarity
end`

const Placeholder =({ children }) => <span className="ph">{children}</span>
const filled = (v) => v !== undefined && v !== null && String(v).trim() !== ''

const NAV = [
  ['games', 'Projects'],
  ['code', 'Code'],
  ['skills', 'Skills'],
  ['history', 'History'],
  ['contact', 'Contact'],
]

function readTheme() {
  try { return localStorage.getItem('theme') } catch { return null }
}

function useTheme() {
  const [theme, setTheme] = useState(readTheme)
  useEffect(() => {
    const root = document.documentElement
    if (theme) root.dataset.theme = theme
    else delete root.dataset.theme
    try { theme ? localStorage.setItem('theme', theme) : localStorage.removeItem('theme') } catch { /* storage blocked */ }
  }, [theme])
  const isDark = theme ? theme === 'dark' : window.matchMedia?.('(prefers-color-scheme: dark)').matches
  return [isDark, () => setTheme(isDark ? 'light' : 'dark')]
}

// Fade sections in as they scroll into view.
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } })
    }, { threshold: 0.12 })
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [])
}

// Highlight the nav link for the section on screen.
function useActiveSection() {
  const [active, setActive] = useState('')
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
    }, { rootMargin: '-45% 0px -50% 0px' })
    NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  return active
}

function CopyButton({ text }) {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1600) } catch { /* clipboard blocked */ }
  }
  return (
    <button type="button" className="copy" onClick={copy} aria-live="polite">
      {done ? 'Copied ✓' : 'Copy'}
    </button>
  )
}

export default function App() {
  const [isDark, toggleTheme] = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection()
  useReveal()

  const stats = [
    [`${profile.years}+`, 'years in Studio'],
    [games.length, 'featured projects'],
    [skills.reduce((n, s) => n + s.tags.length, 0), 'core skills'],
  ]

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <nav className="topbar" aria-label="Main">
        <div className="wrap bar">
          <a className="logo" href="#top" onClick={() => setMenuOpen(false)}>
            <span className="stud" aria-hidden="true" />{profile.name}
          </a>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={menuOpen}
            aria-controls="nav-links"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
          <ul id="nav-links" className={menuOpen ? 'open' : ''}>
            {NAV.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setMenuOpen(false)}>{label}</a>
              </li>
            ))}
            <li>
              <button type="button" className="theme" onClick={toggleTheme} aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}>
                {isDark ? '☀' : '☾'}
              </button>
            </li>
          </ul>
        </div>
      </nav>

      <header id="top">
        <div className="wrap">
          <div className="hero">
            <div>
              <p className="eyebrow">
                {profile.role} · {profile.years} years
                {profile.available && <span className="status"><i aria-hidden="true" />Open for work</span>}
              </p>
              <h1>{profile.name}</h1>
              <p className="lede">{profile.intro}</p>
              <div className="actions">
                <a className="btn" href="#games">See my games</a>
                <a className="btn alt" href="#contact">Hire me</a>
              </div>
              <dl className="stats">
                {stats.map(([n, l]) => (
                  <div key={l}><dt>{l}</dt><dd>{n}</dd></div>
                ))}
              </dl>
            </div>
            <figure className="photo">
              <img src={photo} alt={`${profile.name} in a black shirt and jeans against a black slatted wall`} width="380" height="377" />
            </figure>
          </div>
        </div>
      </header>

      <main id="main" className="wrap">
        <section id="games" className="reveal">
          <div className="head">
            <h2>Projects</h2>
            <p>Games I've designed, scripted and shipped on Roblox.</p>
          </div>
          <div className="grid">
            {games.map((g) => {
              const Wrap = filled(g.link) ? 'a' : 'div'
              return (
                <article className="card game" key={g.name}>
                  <Wrap className="thumb" {...(filled(g.link) ? { href: g.link, target: '_blank', rel: 'noreferrer', 'aria-label': `Play ${g.name} on Roblox` } : {})}>
                    {g.image ? <img src={g.image} alt={`Screenshot of ${g.name}`} loading="lazy" /> : <Placeholder>screenshot</Placeholder>}
                  </Wrap>
                  {g.genre && <span className="genre">{g.genre}</span>}
                  <h3>{g.name}</h3>
                  <p>{g.about}</p>
                  {g.built?.length > 0 && (
                    <ul className="built" aria-label="What I built">
                      {g.built.map((b) => <li key={b}>{b}</li>)}
                    </ul>
                  )}
                  <div className="meta">
                    {filled(g.visits) ? <span className="chip">▶ {g.visits} visits</span> : <Placeholder>visits</Placeholder>}
                    {filled(g.role) ? <span className="chip">{g.role}</span> : <Placeholder>my role</Placeholder>}
                  </div>
                  {filled(g.link)
                    ? <a className="play" href={g.link} target="_blank" rel="noreferrer">Play on Roblox →</a>
                    : <Placeholder>link</Placeholder>}
                </article>
              )
            })}
          </div>
        </section>

        <section id="code" className="reveal">
          <div className="head">
            <h2>From the code</h2>
            <p>The weighted egg roll behind Hatch an Egg, simplified.</p>
          </div>
          <div className="studio">
            <div className="studio-bar">
              <span className="dots" aria-hidden="true"><i /><i /><i /></span>
              <span className="tab">ServerScriptService › EggService.lua</span>
            </div>
            <pre><code>{LUAU}</code></pre>
          </div>
        </section>

        <section id="skills" className="reveal">
          <div className="head">
            <h2>What I work with</h2>
            <p>The tools and systems I reach for on every project.</p>
          </div>
          <div className="grid">
            {skills.map((s) => (
              <div className="card skill" key={s.title}>
                <span className="icon" aria-hidden="true">{s.icon}</span>
                <h3>{s.title}</h3>
                <ul className="tags">
                  {s.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="history" className="reveal">
          <div className="head">
            <h2>{profile.years} years of building</h2>
          </div>
          <ol className="time">
            {timeline.map((t) => (
              <li key={t.years}>
                <span className="when">{t.years}</span>
                <strong>{t.title}</strong>
                {filled(t.text) ? <p>{t.text}</p> : <p><Placeholder>details</Placeholder></p>}
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className="reveal">
          <div className="card cta">
            <div>
              <h2>Work with me</h2>
              <p>Open to commissions and team roles. Tell me about your game and I'll get back to you within a day or two.</p>
            </div>
            <ul className="contacts">
              {contacts.map((c) => (
                <li key={c.label}>
                  <span className="label">{c.label}</span>
                  <span className="value">
                    {!filled(c.value)
                      ? <Placeholder>your {c.label.toLowerCase()}</Placeholder>
                      : filled(c.href)
                        ? <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{c.value}</a>
                        : c.value}
                  </span>
                  {c.copy && filled(c.value) && <CopyButton text={c.value} />}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap bar">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  )
}
