const nav = document.querySelector('#main-nav')
const menu = document.querySelector('.menu')
const sections = [...nav.querySelectorAll('a')].map(link => ({
  link, node: document.querySelector(link.hash)
}))

function toggleNav(open) {
  menu.setAttribute('aria-expanded', String(open))
  nav.classList.toggle('open', open)
}
menu.addEventListener('click', event => {
  const open = !nav.classList.contains('open')
  toggleNav(open)
  if (open && event.detail === 0) sections[0].link.focus({preventScroll: true})
})
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleNav(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleNav(false)
    menu.focus()
  }
})
document.addEventListener('focusin', event => {
  if (!event.target.closest('.site-head')) toggleNav(false)
})

function updateLocation() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
  const threshold = Math.max(95, window.innerHeight * .27)
  const current = atEnd ? sections[sections.length-1] : sections.filter(s => s.node.getBoundingClientRect().top <= threshold).pop()
  for (const section of sections) {
    if (section === current) section.link.setAttribute('aria-current', 'location')
    else section.link.removeAttribute('aria-current')
  }
}
window.addEventListener('scroll', updateLocation, {passive: true})
window.addEventListener('resize', () => {
  if (window.innerWidth > 810) toggleNav(false)
  updateLocation()
})
updateLocation()

const dialog = document.querySelector('#project-dialog')
const panel = document.querySelector('#dialog-content')
for (const button of document.querySelectorAll('[data-project]')) {
  button.addEventListener('click', () => {
    const template = document.getElementById('info-' + button.dataset.project)
    panel.replaceChildren(template.content.cloneNode(true))
    dialog.setAttribute('aria-label', panel.querySelector('h2').textContent + ' project details')
    dialog.showModal()
    dialog.scrollTop = 0
  })
}
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close()
})
dialog.addEventListener('close', () => panel.replaceChildren())

const copy = document.getElementById('copy-button')
const message = document.getElementById('copy-message')
let copyReset
copy.addEventListener('click', async () => {
  const email = document.querySelector('.email-row a')
  clearTimeout(copyReset)
  try {
    await navigator.clipboard.writeText(email.textContent)
    copy.querySelector('use').setAttribute('href', '#tick')
    message.textContent = 'Email address copied'
  } catch {
    const selection = window.getSelection()
    const range = document.createRange()
    range.selectNodeContents(email)
    selection.removeAllRanges()
    selection.addRange(range)
    message.textContent = 'Email selected. Use Copy to save it.'
  }
  copyReset = setTimeout(() => {
    copy.querySelector('use').setAttribute('href', '#copy')
    message.textContent = ''
  }, 2400)
})
