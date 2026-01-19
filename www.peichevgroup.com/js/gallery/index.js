// Language translations for Gallery page
const translations = {
  bg: {
    // Navigation
    'nav.home': 'Начало',
    'nav.about': 'За Нас',
    'nav.services': 'Услуги',
    'nav.process': 'Процес',
    'nav.gallery': 'Галерия',
    'nav.contact': 'Контакти',
    'nav.cta': 'Безплатна Оферта',

    // Footer
    'footer.description':
      'Производител на мебели по поръчка с над 29 години опит. Собствено производство, 3D дизайн и професионален монтаж.',
    'footer.hours': 'Понеделник - Петък: 9:00 - 18:00',
    'footer.copyright': '© 2026 Пейчев Груп. Всички права запазени.',
    'footer.privacy': 'Политика за Поверителност',
    'footer.terms': 'Условия за Ползване',

    // Gallery Page
    'gallery.badge': 'Нашите Проекти',
    'gallery.title': 'Галерия',
    'gallery.title1': 'Галерия на',
    'gallery.title2': 'Мебели',
    'gallery.description':
      'Разгледайте нашите мебели - всеки проект е изработен с качествени материали и внимание към детайла.',
    'gallery.living': 'Холно обзавеждане',
    'gallery.bedroom': 'Спално обзавеждане',
    'gallery.kitchen': 'Кухненско обзавеждане',
    'gallery.cta.title1': 'Готови за Вашия',
    'gallery.cta.title2': 'Уникален Проект?',
    'gallery.cta.description':
      'Свържете се с нас за безплатна консултация и оферта за вашите мебели по поръчка',
    'gallery.cta.button': 'Заявете Консултация',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.services': 'Services',
    'nav.process': 'Process',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact',
    'nav.cta': 'Free Quote',

    // Footer
    'footer.description':
      'Custom furniture manufacturer with over 29 years of experience. In-house production, 3D design and professional installation.',
    'footer.hours': 'Monday - Friday: 9:00 AM - 6:00 PM',
    'footer.copyright': '© 2026 Peychev Group. All rights reserved.',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Use',

    // Gallery Page
    'gallery.badge': 'Our Projects',
    'gallery.title': 'Gallery',
    'gallery.title1': 'Gallery of',
    'gallery.title2': 'Furniture',
    'gallery.description':
      'Explore our furniture - every project is crafted with quality materials and attention to detail.',
    'gallery.living': 'Living Room Furniture',
    'gallery.bedroom': 'Bedroom Furniture',
    'gallery.kitchen': 'Kitchen Furniture',
    'gallery.cta.title1': 'Ready for Your',
    'gallery.cta.title2': 'Unique Project?',
    'gallery.cta.description':
      'Contact us for a free consultation and quote for your custom furniture',
    'gallery.cta.button': 'Request Consultation',
  },
}

let currentLang = 'bg'

// Lightbox state
let lightboxImages = []
let currentImageIndex = 0
let lightboxOpen = false

// Touch swipe state
let touchStartX = 0
let touchStartY = 0
let touchEndX = 0
let touchEndY = 0
let touchCurrentX = 0
let touchCurrentY = 0
let isDragging = false
let dragStartTime = 0
let swipeDirection = null // 'horizontal' or 'vertical'

// Gallery tab filter handler
function handleGalleryTabClick(event) {
  const clickedTab = event.currentTarget
  const category = clickedTab.getAttribute('data-category')

  // Update active tab styles
  const allTabs = document.querySelectorAll('.gallery-tab')
  allTabs.forEach((tab) => {
    tab.classList.remove(
      'active',
      'bg-gradient-to-r',
      'from-amber-600',
      'to-amber-700',
      'text-white',
      'shadow-lg',
      'shadow-amber-500/30'
    )
    tab.classList.add('bg-slate-100', 'text-slate-700', 'hover:bg-slate-200')
  })

  clickedTab.classList.remove(
    'bg-slate-100',
    'text-slate-700',
    'hover:bg-slate-200'
  )
  clickedTab.classList.add(
    'active',
    'bg-gradient-to-r',
    'from-amber-600',
    'to-amber-700',
    'text-white',
    'shadow-lg',
    'shadow-amber-500/30'
  )

  // Filter gallery items
  const allItems = document.querySelectorAll('.gallery-item')
  allItems.forEach((item) => {
    const itemCategory = item.getAttribute('data-category')
    if (itemCategory === category) {
      item.classList.remove('hidden')
    } else {
      item.classList.add('hidden')
    }
  })
}

// Language switcher handlers
function handleLanguageSwitcherClick(event) {
  event.preventDefault()
  currentLang = currentLang === 'bg' ? 'en' : 'bg'
  updateLanguage()
}

function updateLanguage() {
  const t = translations[currentLang]

  // Update language button labels
  const langButton = document.getElementById('currentLang')
  const langButtonMobile = document.getElementById('currentLangMobile')

  if (langButton) {
    langButton.textContent = currentLang.toUpperCase()
  }

  if (langButtonMobile) {
    langButtonMobile.textContent = currentLang.toUpperCase()
  }

  // Update all elements with data-translate attribute
  const translatableElements = document.querySelectorAll('[data-translate]')
  translatableElements.forEach((element) => {
    const key = element.getAttribute('data-translate')
    if (t[key]) {
      element.textContent = t[key]
    }
  })

  // Save language preference
  localStorage.setItem('preferredLanguage', currentLang)
}

// Mobile menu animation handler
let menuAnimating = false
let menuTimeoutId = null
let isMenuOpen = false

function toggleMobileMenu() {
  const mobileMenu = document.getElementById('mobile-navigation-menu')
  if (!mobileMenu || menuAnimating) return

  menuAnimating = true

  // Clear any existing timeout
  if (menuTimeoutId) {
    clearTimeout(menuTimeoutId)
  }

  if (!isMenuOpen) {
    // Open menu
    mobileMenu.style.maxHeight = '600px'
    isMenuOpen = true

    menuTimeoutId = setTimeout(() => {
      menuAnimating = false
    }, 350)
  } else {
    // Close menu
    mobileMenu.style.maxHeight = '0'
    isMenuOpen = false

    menuTimeoutId = setTimeout(() => {
      menuAnimating = false
    }, 350)
  }
}

function closeMobileMenu() {
  const mobileMenu = document.getElementById('mobile-navigation-menu')
  if (!mobileMenu || menuAnimating || !isMenuOpen) return

  menuAnimating = true
  mobileMenu.style.maxHeight = '0'
  isMenuOpen = false

  if (menuTimeoutId) {
    clearTimeout(menuTimeoutId)
  }

  menuTimeoutId = setTimeout(() => {
    menuAnimating = false
  }, 350)
}

// Lightbox handlers
function openLightbox(galleryItem) {
  const lightbox = document.getElementById('gallery-lightbox')
  if (!lightbox) return

  // Get images from data-gallery attribute or use the main image
  const galleryData = galleryItem.getAttribute('data-gallery')
  const mainImg = galleryItem.querySelector('img')
  const title = galleryItem.querySelector('h3')?.textContent || ''

  if (galleryData) {
    try {
      lightboxImages = JSON.parse(galleryData)
    } catch {
      lightboxImages = [{ src: mainImg.src, alt: mainImg.alt }]
    }
  } else {
    // Use main image only
    lightboxImages = [{ src: mainImg.src, alt: mainImg.alt }]
  }

  currentImageIndex = 0
  lightboxOpen = true

  // Show lightbox
  lightbox.classList.remove('hidden')
  lightbox.classList.add('flex')
  document.body.style.overflow = 'hidden'

  // Update lightbox content
  updateLightboxImage(title)
}

function closeLightbox() {
  const lightbox = document.getElementById('gallery-lightbox')
  if (!lightbox) return

  lightbox.classList.add('hidden')
  lightbox.classList.remove('flex')
  document.body.style.overflow = ''
  lightboxOpen = false
  lightboxImages = []
  currentImageIndex = 0
}

function updateLightboxImage(title) {
  const img = document.getElementById('lightbox-image')
  const titleEl = document.getElementById('lightbox-title')
  const currentEl = document.getElementById('lightbox-current')
  const totalEl = document.getElementById('lightbox-total')
  const thumbnailsContainer = document.getElementById('lightbox-thumbnails')

  if (!img || !lightboxImages.length) return

  const currentImage = lightboxImages[currentImageIndex]
  img.src = currentImage.src
  img.alt = currentImage.alt || ''

  if (titleEl) titleEl.textContent = title || ''
  if (currentEl) currentEl.textContent = currentImageIndex + 1
  if (totalEl) totalEl.textContent = lightboxImages.length

  // Update thumbnails
  if (thumbnailsContainer) {
    thumbnailsContainer.innerHTML = lightboxImages
      .map(
        (image, index) => `
      <button class="lightbox-thumb w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all duration-300 ${index === currentImageIndex ? 'border-amber-500 scale-110' : 'border-transparent opacity-60 hover:opacity-100'}" data-index="${index}">
        <img src="${image.src}" alt="" class="w-full h-full object-cover">
      </button>
    `
      )
      .join('')

    // Add click handlers to thumbnails
    thumbnailsContainer.querySelectorAll('.lightbox-thumb').forEach((thumb) => {
      thumb.addEventListener('click', () => {
        currentImageIndex = parseInt(thumb.getAttribute('data-index'))
        updateLightboxImage(title)
      })
    })
  }

  // Show/hide navigation based on image count
  const prevBtn = document.getElementById('lightbox-prev')
  const nextBtn = document.getElementById('lightbox-next')
  if (prevBtn)
    prevBtn.style.display = lightboxImages.length > 1 ? 'flex' : 'none'
  if (nextBtn)
    nextBtn.style.display = lightboxImages.length > 1 ? 'flex' : 'none'
}

function nextImage() {
  if (lightboxImages.length <= 1) return
  currentImageIndex = (currentImageIndex + 1) % lightboxImages.length
  const titleEl = document.getElementById('lightbox-title')
  updateLightboxImage(titleEl?.textContent || '')
}

function prevImage() {
  if (lightboxImages.length <= 1) return
  currentImageIndex =
    (currentImageIndex - 1 + lightboxImages.length) % lightboxImages.length
  const titleEl = document.getElementById('lightbox-title')
  updateLightboxImage(titleEl?.textContent || '')
}

function handleTouchStart(event) {
  if (!lightboxOpen) return
  touchStartX = event.changedTouches[0].screenX
  touchStartY = event.changedTouches[0].screenY
  touchCurrentX = touchStartX
  touchCurrentY = touchStartY
  isDragging = true
  dragStartTime = Date.now()
  swipeDirection = null // Reset direction

  const wrapper = document.getElementById('lightbox-image-wrapper')
  if (wrapper) {
    wrapper.style.transition = 'none'
  }
}

function handleTouchMove(event) {
  if (!lightboxOpen || !isDragging) return

  touchCurrentX = event.changedTouches[0].screenX
  touchCurrentY = event.changedTouches[0].screenY
  const diffX = touchCurrentX - touchStartX
  const diffY = touchCurrentY - touchStartY

  // Determine swipe direction on first significant movement
  if (!swipeDirection && (Math.abs(diffX) > 10 || Math.abs(diffY) > 10)) {
    swipeDirection =
      Math.abs(diffX) > Math.abs(diffY) ? 'horizontal' : 'vertical'
  }

  const wrapper = document.getElementById('lightbox-image-wrapper')
  if (!wrapper) return

  if (swipeDirection === 'horizontal') {
    // Horizontal swipe for image navigation
    event.preventDefault()
    let translateX = diffX
    if (
      (currentImageIndex === 0 && diffX > 0) ||
      (currentImageIndex === lightboxImages.length - 1 && diffX < 0)
    ) {
      translateX = diffX * 0.3 // Resistance effect
    }
    wrapper.style.transform = `translateX(${translateX}px)`
  } else if (swipeDirection === 'vertical' && diffY > 0) {
    // Vertical swipe down to close
    event.preventDefault()
    const translateY = diffY * 0.8 // Slight resistance
    const opacity = Math.max(0.3, 1 - diffY / 300)
    const scale = Math.max(0.9, 1 - diffY / 1000)
    wrapper.style.transform = `translateY(${translateY}px) scale(${scale})`
    wrapper.style.opacity = opacity
  }
}

function handleTouchEnd(event) {
  if (!lightboxOpen || !isDragging) return

  isDragging = false
  touchEndX = event.changedTouches[0].screenX
  touchEndY = event.changedTouches[0].screenY

  const wrapper = document.getElementById('lightbox-image-wrapper')
  const diffX = touchEndX - touchStartX
  const diffY = touchEndY - touchStartY
  const dragDuration = Date.now() - dragStartTime
  const velocityX = Math.abs(diffX) / dragDuration
  const velocityY = Math.abs(diffY) / dragDuration

  // Determine if swipe was successful based on distance or velocity
  const swipeThreshold = 50
  const velocityThreshold = 0.5
  const verticalCloseThreshold = 100

  if (wrapper) {
    wrapper.style.transition = 'transform 0.3s ease-out, opacity 0.3s ease-out'
  }

  if (swipeDirection === 'vertical' && diffY > 0) {
    // Check if swipe down should close the lightbox
    if (diffY > verticalCloseThreshold || velocityY > velocityThreshold) {
      // Animate out and close
      if (wrapper) {
        wrapper.style.transform = `translateY(${window.innerHeight}px) scale(0.8)`
        wrapper.style.opacity = '0'
      }
      setTimeout(() => {
        closeLightbox()
        // Reset wrapper styles after close
        if (wrapper) {
          wrapper.style.transition = 'none'
          wrapper.style.transform = 'translateX(0)'
          wrapper.style.opacity = '1'
        }
      }, 300)
    } else {
      // Not enough to close, bounce back
      resetSlidePosition()
    }
  } else if (swipeDirection === 'horizontal') {
    if (
      (Math.abs(diffX) > swipeThreshold || velocityX > velocityThreshold) &&
      lightboxImages.length > 1
    ) {
      if (diffX < 0 && currentImageIndex < lightboxImages.length - 1) {
        // Swipe left - next image
        animateSlide('left')
      } else if (diffX > 0 && currentImageIndex > 0) {
        // Swipe right - previous image
        animateSlide('right')
      } else {
        // Bounce back
        resetSlidePosition()
      }
    } else {
      // Not enough to trigger swipe, bounce back
      resetSlidePosition()
    }
  } else {
    resetSlidePosition()
  }

  swipeDirection = null
}

function animateSlide(direction) {
  const wrapper = document.getElementById('lightbox-image-wrapper')
  if (!wrapper) return

  const slideDistance = window.innerWidth
  wrapper.style.transform = `translateX(${direction === 'left' ? -slideDistance : slideDistance}px)`
  wrapper.style.opacity = '0'

  setTimeout(() => {
    if (direction === 'left') {
      nextImage()
    } else {
      prevImage()
    }

    // Reset position from opposite side
    wrapper.style.transition = 'none'
    wrapper.style.transform = `translateX(${direction === 'left' ? slideDistance : -slideDistance}px)`

    // Animate back to center
    requestAnimationFrame(() => {
      wrapper.style.transition =
        'transform 0.3s ease-out, opacity 0.3s ease-out'
      wrapper.style.transform = 'translateX(0)'
      wrapper.style.opacity = '1'
    })
  }, 150)
}

function resetSlidePosition() {
  const wrapper = document.getElementById('lightbox-image-wrapper')
  if (wrapper) {
    wrapper.style.transform = 'translateX(0)'
    wrapper.style.opacity = '1'
  }
}

function handleGalleryItemClick(event) {
  const galleryItem = event.currentTarget
  openLightbox(galleryItem)
}

function handleLightboxClose() {
  closeLightbox()
}

function handleLightboxPrev() {
  prevImage()
}

function handleLightboxNext() {
  nextImage()
}

function handleLightboxKeydown(event) {
  if (!lightboxOpen) return

  if (event.key === 'Escape') {
    closeLightbox()
  } else if (event.key === 'ArrowRight') {
    nextImage()
  } else if (event.key === 'ArrowLeft') {
    prevImage()
  }
}

function handleLightboxBackdropClick(event) {
  if (event.target.id === 'gallery-lightbox') {
    closeLightbox()
  }
}

export function init() {
  // Load saved language preference
  const savedLang = localStorage.getItem('preferredLanguage')
  if (savedLang && translations[savedLang]) {
    currentLang = savedLang
  }

  // Language switcher buttons
  const langSwitcher = document.getElementById('langSwitcher')
  const langSwitcherMobile = document.getElementById('langSwitcherMobile')

  if (langSwitcher) {
    langSwitcher.addEventListener('click', handleLanguageSwitcherClick)
  }
  if (langSwitcherMobile) {
    langSwitcherMobile.addEventListener('click', handleLanguageSwitcherClick)
  }

  // Automatically show kitchen items on page load
  const kitchenItems = document.querySelectorAll(
    '.gallery-item[data-category="kitchen"]'
  )
  kitchenItems.forEach((item) => {
    item.classList.remove('hidden')
  })

  // Add click handlers to gallery tabs
  const galleryTabs = document.querySelectorAll('.gallery-tab')
  galleryTabs.forEach((tab) => {
    tab.addEventListener('click', handleGalleryTabClick)
  })

  // Add click handlers to gallery items for lightbox
  const galleryItems = document.querySelectorAll('.gallery-item')
  galleryItems.forEach((item) => {
    item.style.cursor = 'pointer'
    item.addEventListener('click', handleGalleryItemClick)
  })

  // Lightbox controls
  const closeBtn = document.getElementById('lightbox-close')
  const prevBtn = document.getElementById('lightbox-prev')
  const nextBtn = document.getElementById('lightbox-next')
  const lightbox = document.getElementById('gallery-lightbox')

  if (closeBtn) closeBtn.addEventListener('click', handleLightboxClose)
  if (prevBtn) prevBtn.addEventListener('click', handleLightboxPrev)
  if (nextBtn) nextBtn.addEventListener('click', handleLightboxNext)
  if (lightbox) lightbox.addEventListener('click', handleLightboxBackdropClick)

  // Keyboard navigation
  document.addEventListener('keydown', handleLightboxKeydown)

  // Touch swipe support for lightbox
  const swipeArea = document.getElementById('lightbox-swipe-area')
  if (swipeArea) {
    swipeArea.addEventListener('touchstart', handleTouchStart, {
      passive: true,
    })
    swipeArea.addEventListener('touchmove', handleTouchMove, { passive: false })
    swipeArea.addEventListener('touchend', handleTouchEnd, { passive: true })
  }

  // Also add touch listeners to the lightbox itself for better swipe area
  if (lightbox) {
    lightbox.addEventListener('touchstart', handleTouchStart, { passive: true })
    lightbox.addEventListener('touchmove', handleTouchMove, { passive: false })
    lightbox.addEventListener('touchend', handleTouchEnd, { passive: true })
  }

  // Initialize language
  updateLanguage()

  // Mobile menu toggle with debounce protection - using custom ID
  const menuToggleBtn = document.getElementById('mobile-menu-toggle-btn')

  if (menuToggleBtn) {
    menuToggleBtn.addEventListener('click', (e) => {
      e.preventDefault()
      e.stopPropagation()
      toggleMobileMenu()
    })
  }

  // Close mobile menu when clicking a navigation link
  const mobileMenu = document.getElementById('mobile-navigation-menu')
  if (mobileMenu) {
    const mobileNavLinks = mobileMenu.querySelectorAll('a')
    mobileNavLinks.forEach((link) => {
      link.addEventListener('click', () => {
        closeMobileMenu()
      })
    })
  }

  // Performance optimization: Add Intersection Observer for visible items only
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target
            // Ensure image has loading attribute
            if (!img.hasAttribute('loading')) {
              img.setAttribute('loading', 'lazy')
            }
            if (!img.hasAttribute('decoding')) {
              img.setAttribute('decoding', 'async')
            }
            imageObserver.unobserve(img)
          }
        })
      },
      {
        rootMargin: '50px', // Start loading 50px before entering viewport
      }
    )

    // Observe all gallery images
    document.querySelectorAll('.gallery-item img').forEach((img) => {
      imageObserver.observe(img)
    })
  }
}

export function teardown() {
  // Remove language switcher listeners
  const langSwitcher = document.getElementById('langSwitcher')
  const langSwitcherMobile = document.getElementById('langSwitcherMobile')

  if (langSwitcher) {
    langSwitcher.removeEventListener('click', handleLanguageSwitcherClick)
  }
  if (langSwitcherMobile) {
    langSwitcherMobile.removeEventListener('click', handleLanguageSwitcherClick)
  }

  // Remove gallery tab listeners
  const galleryTabs = document.querySelectorAll('.gallery-tab')
  galleryTabs.forEach((tab) => {
    tab.removeEventListener('click', handleGalleryTabClick)
  })

  // Remove gallery item listeners
  const galleryItems = document.querySelectorAll('.gallery-item')
  galleryItems.forEach((item) => {
    item.removeEventListener('click', handleGalleryItemClick)
  })

  // Remove lightbox listeners
  const closeBtn = document.getElementById('lightbox-close')
  const prevBtn = document.getElementById('lightbox-prev')
  const nextBtn = document.getElementById('lightbox-next')
  const lightbox = document.getElementById('gallery-lightbox')

  if (closeBtn) closeBtn.removeEventListener('click', handleLightboxClose)
  if (prevBtn) prevBtn.removeEventListener('click', handleLightboxPrev)
  if (nextBtn) nextBtn.removeEventListener('click', handleLightboxNext)
  if (lightbox)
    lightbox.removeEventListener('click', handleLightboxBackdropClick)

  document.removeEventListener('keydown', handleLightboxKeydown)

  // Remove touch listeners
  const swipeArea = document.getElementById('lightbox-swipe-area')
  if (swipeArea) {
    swipeArea.removeEventListener('touchstart', handleTouchStart)
    swipeArea.removeEventListener('touchmove', handleTouchMove)
    swipeArea.removeEventListener('touchend', handleTouchEnd)
  }

  if (lightbox) {
    lightbox.removeEventListener('touchstart', handleTouchStart)
    lightbox.removeEventListener('touchmove', handleTouchMove)
    lightbox.removeEventListener('touchend', handleTouchEnd)
  }

  // Clear menu timeout
  if (menuTimeoutId) {
    clearTimeout(menuTimeoutId)
  }
}
