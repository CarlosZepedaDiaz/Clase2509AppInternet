// ===== CONFIGURACIÓN GLOBAL =====
const CONFIG = {
  STORAGE_KEYS: {
    THEME: 'presentation-theme',
    SIDEBAR_STATE: 'sidebar-state'
  },
  THEMES: {
    LIGHT: 'light',
    DARK: 'dark'
  },
  KEYBOARD_SHORTCUTS: {
    TOGGLE_SIDEBAR: 'm',
    TOGGLE_THEME: 't',
    NEXT_SLIDE: ['ArrowRight', 'Space'],
    PREV_SLIDE: ['ArrowLeft'],
    FIRST_SLIDE: 'Home',
    LAST_SLIDE: 'End',
    OVERVIEW: 'o',
    HELP: 'h'
  }
};

// ===== ESTADO DE LA APLICACIÓN =====
class PresentationState {
  constructor() {
    this.currentSlide = 0;
    this.totalSlides = 0;
    this.sidebarOpen = false;
    this.theme = CONFIG.THEMES.LIGHT;
    this.reveal = null;
  }

  init() {
    this.loadFromStorage();
    this.setupReveal();
    this.setupEventListeners();
    this.updateProgress();
    this.applyTheme();
    this.updateSidebar();
  }

  loadFromStorage() {
    this.theme = localStorage.getItem(CONFIG.STORAGE_KEYS.THEME) || CONFIG.THEMES.LIGHT;
    this.sidebarOpen = localStorage.getItem(CONFIG.STORAGE_KEYS.SIDEBAR_STATE) === 'true';
  }

  saveToStorage() {
    localStorage.setItem(CONFIG.STORAGE_KEYS.THEME, this.theme);
    localStorage.setItem(CONFIG.STORAGE_KEYS.SIDEBAR_STATE, this.sidebarOpen.toString());
  }

  setupReveal() {
    this.reveal = new Reveal({
      hash: true,
      controls: true,
      progress: true,
      center: false,
      transition: 'slide',
      transitionSpeed: 'default',
      backgroundTransition: 'fade',
      // Optimizado para 1920x1080
      width: 1800,
      height: 1000,
      margin: 0.04,
      minScale: 0.2,
      maxScale: 2.0,
      keyboard: {
        // Deshabilitamos algunos atajos por defecto para usar los nuestros
        77: null, // m para sidebar
        84: null, // t para tema
        72: null  // h para ayuda
      },
      plugins: [RevealHighlight, RevealNotes]
    });

    this.reveal.initialize().then(() => {
      this.totalSlides = this.reveal.getTotalSlides();
      this.updateProgress();
      this.setupSlideNavigation();
    });

    // Eventos de Reveal.js
    this.reveal.on('slidechanged', (event) => {
      this.currentSlide = this.reveal.getIndices().h;
      this.updateProgress();
      this.updateActiveNavItem();
    });
  }

  setupEventListeners() {
    // Toggle sidebar
    document.getElementById('menu-toggle').addEventListener('click', () => {
      this.toggleSidebar();
    });

    // Toggle theme
    document.getElementById('theme-toggle').addEventListener('click', () => {
      this.toggleTheme();
    });

    // Cerrar sidebar al hacer click fuera
    document.addEventListener('click', (e) => {
      const sidebar = document.getElementById('sidebar');
      const menuToggle = document.getElementById('menu-toggle');
      
      if (this.sidebarOpen &&
          !sidebar.contains(e.target) &&
          !menuToggle.contains(e.target)) {
        this.closeSidebar();
      }
    });

    // Navegación con teclado
    document.addEventListener('keydown', (e) => {
      this.handleKeyboardShortcuts(e);
    });

    // Navegación del sidebar
    this.setupSidebarNavigation();

    // Resize handler
    window.addEventListener('resize', () => {
      if (this.reveal) {
        this.reveal.layout();
      }
    });
  }

  handleKeyboardShortcuts(e) {
    // Prevenir acciones si estamos en un input
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
      return;
    }

    switch(e.key.toLowerCase()) {
      case CONFIG.KEYBOARD_SHORTCUTS.TOGGLE_SIDEBAR:
        e.preventDefault();
        this.toggleSidebar();
        break;
      
      case CONFIG.KEYBOARD_SHORTCUTS.TOGGLE_THEME:
        e.preventDefault();
        this.toggleTheme();
        break;
      
      case CONFIG.KEYBOARD_SHORTCUTS.OVERVIEW:
        e.preventDefault();
        this.reveal.toggleOverview();
        break;
      
      case CONFIG.KEYBOARD_SHORTCUTS.HELP:
        e.preventDefault();
        this.showHelp();
        break;
    }
  }

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
    this.updateSidebar();
    this.saveToStorage();
  }

  closeSidebar() {
    this.sidebarOpen = false;
    this.updateSidebar();
    this.saveToStorage();
  }

  updateSidebar() {
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('menu-toggle');
    
    if (this.sidebarOpen) {
      sidebar.classList.add('open');
      menuToggle.setAttribute('aria-expanded', 'true');
    } else {
      sidebar.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
    
    this.saveToStorage();
  }

  toggleTheme() {
    this.theme = this.theme === CONFIG.THEMES.LIGHT ? CONFIG.THEMES.DARK : CONFIG.THEMES.LIGHT;
    this.applyTheme();
    this.saveToStorage();
  }

  applyTheme() {
    document.documentElement.setAttribute('data-theme', this.theme);
    const themeToggle = document.getElementById('theme-toggle');
    
    if (this.theme === CONFIG.THEMES.DARK) {
      themeToggle.innerHTML = '☀️';
      themeToggle.setAttribute('aria-label', 'Cambiar a tema claro');
    } else {
      themeToggle.innerHTML = '🌙';
      themeToggle.setAttribute('aria-label', 'Cambiar a tema oscuro');
    }
  }

  updateProgress() {
    const progressFill = document.querySelector('.progress-fill');
    const progress = this.totalSlides > 0 ? (this.currentSlide / (this.totalSlides - 1)) * 100 : 0;
    progressFill.style.width = `${Math.min(progress, 100)}%`;
  }

  setupSidebarNavigation() {
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const slideId = link.getAttribute('href').substring(1);
        this.navigateToSlide(slideId);
        this.closeSidebar();
      });
    });
  }

  navigateToSlide(slideId) {
    const slideElement = document.getElementById(slideId);
    if (slideElement && this.reveal) {
      const slideIndex = Array.from(document.querySelectorAll('.slides > section')).indexOf(slideElement);
      if (slideIndex !== -1) {
        this.reveal.slide(slideIndex);
      }
    }
  }

  updateActiveNavItem() {
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    const currentSlideElement = this.reveal.getCurrentSlide();
    const currentSlideId = currentSlideElement ? currentSlideElement.id : '';
    
    navLinks.forEach(link => {
      const linkSlideId = link.getAttribute('href').substring(1);
      if (linkSlideId === currentSlideId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  setupSlideNavigation() {
    // Agregar navegación con botones si es necesario
    this.addNavigationButtons();
  }

  addNavigationButtons() {
    // Solo agregar si no existen
    if (document.querySelector('.nav-buttons')) return;

    const navButtons = document.createElement('div');
    navButtons.className = 'nav-buttons';
    navButtons.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      display: flex;
      gap: 10px;
      z-index: 1000;
    `;

    const prevButton = this.createNavButton('‹', 'Slide anterior', () => {
      this.reveal.prev();
    });

    const nextButton = this.createNavButton('›', 'Slide siguiente', () => {
      this.reveal.next();
    });

    navButtons.appendChild(prevButton);
    navButtons.appendChild(nextButton);
    document.body.appendChild(navButtons);
  }

  createNavButton(text, ariaLabel, onClick) {
    const button = document.createElement('button');
    button.textContent = text;
    button.setAttribute('aria-label', ariaLabel);
    button.style.cssText = `
      background: var(--accent-primary);
      color: white;
      border: none;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 8px var(--shadow);
      transition: all 0.2s ease;
    `;

    button.addEventListener('click', onClick);
    
    button.addEventListener('mouseenter', () => {
      button.style.transform = 'scale(1.1)';
      button.style.background = 'var(--accent-secondary)';
    });

    button.addEventListener('mouseleave', () => {
      button.style.transform = 'scale(1)';
      button.style.background = 'var(--accent-primary)';
    });

    return button;
  }

  showHelp() {
    const helpContent = `
      <h3>Atajos de Teclado</h3>
      <ul>
        <li><kbd>M</kbd> - Abrir/cerrar menú lateral</li>
        <li><kbd>T</kbd> - Cambiar tema claro/oscuro</li>
        <li><kbd>→</kbd> o <kbd>Espacio</kbd> - Siguiente slide</li>
        <li><kbd>←</kbd> - Slide anterior</li>
        <li><kbd>Home</kbd> - Primer slide</li>
        <li><kbd>End</kbd> - Último slide</li>
        <li><kbd>O</kbd> - Vista general</li>
        <li><kbd>H</kbd> - Mostrar esta ayuda</li>
        <li><kbd>Esc</kbd> - Salir de vista general</li>
      </ul>
      <h3>Navegación</h3>
      <ul>
        <li>Usa el menú lateral para saltar a secciones específicas</li>
        <li>La barra de progreso muestra tu ubicación actual</li>
        <li>Los botones de navegación están en la esquina inferior derecha</li>
      </ul>
    `;

    this.showModal('Ayuda de Navegación', helpContent);
  }

  showModal(title, content) {
    // Crear modal si no existe
    let modal = document.getElementById('helpModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'helpModal';
      modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 2000;
      `;

      const modalContent = document.createElement('div');
      modalContent.style.cssText = `
        background: var(--bg-primary);
        color: var(--text-primary);
        padding: 2rem;
        border-radius: 8px;
        max-width: 500px;
        max-height: 80vh;
        overflow-y: auto;
        position: relative;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
      `;

      const closeButton = document.createElement('button');
      closeButton.innerHTML = '✕';
      closeButton.style.cssText = `
        position: absolute;
        top: 10px;
        right: 15px;
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: var(--text-secondary);
      `;

      closeButton.addEventListener('click', () => {
        modal.style.display = 'none';
      });

      modalContent.appendChild(closeButton);
      modal.appendChild(modalContent);
      document.body.appendChild(modal);

      // Cerrar con Esc
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
          modal.style.display = 'none';
        }
      });

      // Cerrar al hacer click fuera
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.style.display = 'none';
        }
      });
    }

    // Actualizar contenido
    const modalContent = modal.querySelector('div');
    const closeButton = modalContent.querySelector('button');
    modalContent.innerHTML = `<h2>${title}</h2>${content}`;
    modalContent.appendChild(closeButton);

    // Mostrar modal
    modal.style.display = 'flex';
  }

  // Método para exportar a PDF (requiere configuración adicional)
  exportToPDF() {
    if (window.print) {
      // Cambiar a tema claro para impresión
      const originalTheme = this.theme;
      this.theme = CONFIG.THEMES.LIGHT;
      this.applyTheme();

      // Ocultar elementos no necesarios
      document.body.classList.add('print-mode');

      setTimeout(() => {
        window.print();
        
        // Restaurar tema original
        this.theme = originalTheme;
        this.applyTheme();
        document.body.classList.remove('print-mode');
      }, 500);
    }
  }

  // Método para búsqueda simple
  search(query) {
    if (!query.trim()) return [];

    const slides = document.querySelectorAll('.slides section');
    const results = [];

    slides.forEach((slide, index) => {
      const text = slide.textContent.toLowerCase();
      if (text.includes(query.toLowerCase())) {
        const title = slide.querySelector('h1, h2, h3')?.textContent || `Slide ${index + 1}`;
        results.push({
          slideIndex: index,
          title: title,
          slideId: slide.id || `slide-${index}`
        });
      }
    });

    return results;
  }
}

// ===== UTILIDADES =====
class PresentationUtils {
  static formatCode(code, language = 'javascript') {
    // Función auxiliar para formatear código si es necesario
    return code.trim();
  }

  static createDiagram(type, definition) {
    // Función auxiliar para crear diagramas Mermaid
    const diagramContainer = document.createElement('div');
    diagramContainer.className = 'mermaid';
    diagramContainer.textContent = definition;
    return diagramContainer;
  }

  static debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  static throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }
}

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', () => {
  // Verificar que Reveal.js esté disponible
  if (typeof Reveal === 'undefined') {
    console.error('Reveal.js no está disponible. Asegúrate de incluir la librería.');
    return;
  }

  // Inicializar la aplicación
  const presentation = new PresentationState();
  presentation.init();

  // Hacer disponible globalmente para debugging
  window.presentation = presentation;
  window.PresentationUtils = PresentationUtils;

  // Configurar Mermaid si está disponible
  if (typeof mermaid !== 'undefined') {
    mermaid.initialize({
      startOnLoad: true,
      theme: 'default',
      securityLevel: 'loose',
      fontFamily: 'var(--font-family)',
      fontSize: 16
    });
  }

  console.log('Presentación inicializada correctamente');
});

// ===== MANEJO DE ERRORES =====
window.addEventListener('error', (e) => {
  console.error('Error en la presentación:', e.error);
});

window.addEventListener('unhandledrejection', (e) => {
  console.error('Promise rechazada:', e.reason);
});

// ===== EXPORTAR PARA USO EXTERNO =====
window.PresentationApp = {
  PresentationState,
  PresentationUtils,
  CONFIG
};