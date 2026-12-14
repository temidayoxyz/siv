import './style.css'

/* ── Siv — shared header, footer, interactions ── */

const NAV_ITEMS = [
  { key: 'home', label: 'The studio', href: 'index.html' },
  { key: 'collection', label: 'Collection', href: 'collection.html' },
  { key: 'studio', label: 'Studio', href: 'studio.html' },
  { key: 'contact', label: 'Contact', href: 'contact.html' },
]

export function renderHeader(activeKey) {
  const host = document.getElementById('site-header')
  if (!host) return
  const list = NAV_ITEMS
    .map(
      (item) =>
        `<li><a href="/siv/${item.href}" class="${item.key === activeKey ? 'active' : ''}" ${item.key === activeKey ? 'aria-current="page"' : ''}>${item.label}</a></li>`
    )
    .join('')

  host.innerHTML = `
    <div class="header-inner">
      <a class="brand" href="/siv/index.html" aria-label="Siv — home">
        <span class="brand-mark">S</span>
        <span class="brand-name">Siv<sup>Stockholm</sup></span>
      </a>
      <nav class="nav" aria-label="Main navigation">
        <ul class="nav-list" id="navList">
          ${list}
          <li class="nav-cta"><a class="btn btn-rust" href="/siv/collection.html">The collection</a></li>
        </ul>
        <button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="navList" aria-label="Toggle menu">
          <span class="bar"></span><span class="bar"></span><span class="bar"></span>
        </button>
      </nav>
    </div>
  `

  const btn = host.querySelector('#menuBtn')
  const listEl = host.querySelector('#navList')
  const body = document.body

  const close = () => {
    listEl.classList.remove('open')
    btn.classList.remove('open')
    btn.setAttribute('aria-expanded', 'false')
    body.style.overflow = ''
  }

  btn.addEventListener('click', () => {
    const open = listEl.classList.toggle('open')
    btn.classList.toggle('open', open)
    btn.setAttribute('aria-expanded', String(open))
    body.style.overflow = open ? 'hidden' : ''
  })

  listEl.querySelectorAll('a').forEach((a) => a.addEventListener('click', close))
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && listEl.classList.contains('open')) close()
  })

  const onScroll = () => host.classList.toggle('scrolled', window.scrollY > 30)
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
}

export function renderFooter() {
  const host = document.getElementById('site-footer')
  if (!host) return
  host.innerHTML = `
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="brand" href="/siv/index.html" aria-label="Siv — home">
            <span class="brand-mark">S</span>
            <span class="brand-name">Siv<sup>Stockholm</sup></span>
          </a>
          <p class="footer-tag">Hand-woven textiles from the studio at Åsögatan — heirlooms in Swedish wool and linen since 1964.</p>
        </div>
        <div class="footer-cols">
          <div class="footer-col">
            <h4>The studio</h4>
            <ul>
              <li><a href="/siv/index.html">Home</a></li>
              <li><a href="/siv/collection.html">The collection</a></li>
              <li><a href="/siv/studio.html">The studio</a></li>
              <li><a href="/siv/contact.html">Contact</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Find us</h4>
            <ul>
              <li><a href="/siv/contact.html">Åsögatan 24, Stockholm</a></li>
              <li><a href="mailto:hej@sivvav.se">hej@sivvav.se</a></li>
              <li><a href="tel:+4686401255">+46 8 640 12 55</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Hours</h4>
            <ul>
              <li><span style="color:var(--ink-soft)">Mon–Thu 10–17, Fri 10–18, open studio</span></li>
              <li><span style="color:var(--ink-soft)">Commissions all year round</span></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Siv väveri. Woven slow, kept long.</span>
        <span class="weave">120 warp threads per centimetre</span>
      </div>
    </div>
  `
}

export function initReveal() {
  const els = document.querySelectorAll('.reveal')
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'))
    return
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          io.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12 }
  )
  els.forEach((el) => io.observe(el))
}

export function initForm() {
  const form = document.getElementById('contactForm')
  if (!form) return
  const status = form.querySelector('.form-status')
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const name = form.querySelector('#name').value.trim()
    const email = form.querySelector('#email').value.trim()
    const message = form.querySelector('#message').value.trim()
    if (!name || !email || !message) {
      status.textContent = 'Please fill in every field — the studio reads everything.'
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = 'That email doesn\u2019t look quite right — check it once more.'
      return
    }
    status.textContent = `Tack, ${name}. Your letter is on the loom bench — we reply within two working days.`
    form.reset()
  })
}

export function initCta() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'))
      if (target) {
        e.preventDefault()
        target.scrollIntoView({ behavior: 'smooth' })
      }
    })
  })
}
