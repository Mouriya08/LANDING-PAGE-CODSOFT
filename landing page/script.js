// Mobile menu functionality
function toggleMobileMenu() {
  const mobileNav = document.getElementById("mobileNav")
  const menuIcon = document.querySelector(".menu-icon")
  const closeIcon = document.querySelector(".close-icon")

  mobileNav.classList.toggle("active")

  if (mobileNav.classList.contains("active")) {
    menuIcon.style.display = "none"
    closeIcon.style.display = "inline"
  } else {
    menuIcon.style.display = "inline"
    closeIcon.style.display = "none"
  }
}

// Smooth scrolling functionality
function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId)
  if (element) {
    const headerHeight = document.querySelector(".header").offsetHeight
    const elementPosition = element.offsetTop - headerHeight

    window.scrollTo({
      top: elementPosition,
      behavior: "smooth",
    })
  }

  // Close mobile menu if open
  const mobileNav = document.getElementById("mobileNav")
  if (mobileNav.classList.contains("active")) {
    toggleMobileMenu()
  }
}

// Add scroll effect to header
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header")
  if (window.scrollY > 100) {
    header.style.backgroundColor = "rgba(5, 150, 105, 0.95)"
    header.style.backdropFilter = "blur(10px)"
  } else {
    header.style.backgroundColor = "var(--primary)"
    header.style.backdropFilter = "none"
  }
})

// Add animation on scroll
function animateOnScroll() {
  const elements = document.querySelectorAll(".benefit-card, .testimonial-card, .level-card, .step")

  elements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top
    const elementVisible = 150

    if (elementTop < window.innerHeight - elementVisible) {
      element.style.opacity = "1"
      element.style.transform = "translateY(0)"
    }
  })
}

// Initialize animations
document.addEventListener("DOMContentLoaded", () => {
  // Set initial state for animated elements
  const elements = document.querySelectorAll(".benefit-card, .testimonial-card, .level-card, .step")
  elements.forEach((element) => {
    element.style.opacity = "0"
    element.style.transform = "translateY(30px)"
    element.style.transition = "opacity 0.6s ease, transform 0.6s ease"
  })

  // Run animation check on scroll
  window.addEventListener("scroll", animateOnScroll)

  // Run animation check on load
  animateOnScroll()
})

// Button click handlers
document.addEventListener("DOMContentLoaded", () => {
  const applyButtons = document.querySelectorAll(".btn-primary")
  const learnMoreButtons = document.querySelectorAll(".btn-secondary")

  applyButtons.forEach((button) => {
    button.addEventListener("click", () => {
      alert("Thank you for your interest! Please visit www.codsoft.in to complete your application.")
    })
  })

  learnMoreButtons.forEach((button) => {
    button.addEventListener("click", () => {
      scrollToSection("about")
    })
  })
})
