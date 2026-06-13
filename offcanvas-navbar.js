(() => {
  'use strict'

  const offCanvasNav = document.getElementById('navbarsExampleDefault')
  const navbarToggler = document.getElementById('navbarSideCollapse')

  if (navbarToggler) {
    navbarToggler.addEventListener('click', () => {
      offCanvasNav.classList.toggle('open')
    })
  }
})()
