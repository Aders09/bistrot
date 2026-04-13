// ANIMATION D'APPARITION AU SCROLL
// On sélectionne toutes les cartes
const cartes = document.querySelectorAll('.carte')

// On crée un "observateur" qui surveille quand les éléments apparaissent à l'écran
const observateur = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible')
    }
  })
})

// On dit à l'observateur de surveiller chaque carte
cartes.forEach((carte) => {
  observateur.observe(carte)
})

// COMPTEURS ANIMÉS
const nombres = document.querySelectorAll('.nombre')

const compteur = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const target = parseInt(entry.target.dataset.target)
      let count = 0
      const increment = target / 60

      const timer = setInterval(() => {
        count += increment
        if (count >= target) {
          entry.target.textContent = target
          clearInterval(timer)
        } else {
          entry.target.textContent = Math.floor(count)
        }
      }, 20)

      compteur.unobserve(entry.target)
    }
  })
})

nombres.forEach((nombre) => {
  compteur.observe(nombre)
})

// EFFET 3D SUR LES CARTES
const cartesEl = document.querySelectorAll('.carte')

cartesEl.forEach((carte) => {
  carte.addEventListener('mousemove', (e) => {
    const rect = carte.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centreX = rect.width / 2
    const centreY = rect.height / 2
    const rotateX = (y - centreY) / 10
    const rotateY = (centreX - x) / 10

    carte.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`
    carte.style.boxShadow = `0 20px 40px rgba(0,0,0,0.2)`
  })

  carte.addEventListener('mouseleave', () => {
    carte.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`
    carte.style.boxShadow = `0 4px 15px rgba(0,0,0,0.1)`
  })
})

// MENU HAMBURGER
const hamburger = document.querySelector('.hamburger')
const navLiens = document.querySelector('.nav-liens')

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('actif')
  navLiens.classList.toggle('actif')
})