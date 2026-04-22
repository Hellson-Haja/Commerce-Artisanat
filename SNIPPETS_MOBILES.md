# 💻 Snippets Mobiles Réutilisables

## CSS Snippets

### 1. Dropdown/Select Mobile-Friendly
```css
select {
    appearance: none;
    background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
    background-repeat: no-repeat;
    background-position: right 0.75rem center;
    background-size: 1.5em 1.5em;
    padding-right: 2.5rem;
}
```

### 2. Table Scrollable Mobile
```css
.table-wrapper {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
}

@media (max-width: 599px) {
    table {
        font-size: 0.875rem;
    }
    
    th, td {
        padding: 0.5rem;
    }
}
```

### 3. Hamburger Menu Animation
```css
.menu-toggle {
    width: 2.5rem;
    height: 2.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
}

.menu-toggle.active::after {
    content: '✕';
}

.menu-toggle:not(.active)::after {
    content: '☰';
}
```

### 4. Boutons Tactiles Minimaux
```css
/* Min 44x44px pour hits */
button, a.btn, input[type="button"] {
    min-height: 44px;
    min-width: 44px;
    padding: var(--spacing-xs) var(--spacing-sm);
    touch-action: manipulation;
}

@media (hover: hover) {
    button:hover {
        transform: translateY(-2px);
    }
}

@media (hover: none) {
    button:active {
        background-color: rgba(0,0,0,0.1);
    }
}
```

### 5. Modal Responsive
```css
.modal-content {
    /* Mobile */
    width: 100%;
    max-width: calc(100% - 2rem);
    max-height: 90vh;
    
    /* Desktop */
}

@media (min-width: 600px) {
    .modal-content {
        max-width: 500px;
    }
}
```

## JavaScript Snippets

### 1. Détecteur d'Orientation
```javascript
function handleOrientationChange() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const isLandscape = width > height;
    
    if (isLandscape) {
        document.body.classList.add('landscape');
    } else {
        document.body.classList.remove('landscape');
    }
}

window.addEventListener('orientationchange', handleOrientationChange);
window.addEventListener('resize', handleOrientationChange);
handleOrientationChange();
```

### 2. Détecteur de Viewport Mobile
```javascript
function isMobile() {
    return window.innerWidth < 600;
}

function isTablet() {
    return window.innerWidth >= 600 && window.innerWidth < 900;
}

function isDesktop() {
    return window.innerWidth >= 900;
}

// Utilisation
if (isMobile()) {
    // Code mobile spécifique
}
```

### 3. Menu Hamburger Avancé
```javascript
class MobileMenu {
    constructor(toggleSelector, menuSelector) {
        this.toggle = document.querySelector(toggleSelector);
        this.menu = document.querySelector(menuSelector);
        
        this.init();
    }
    
    init() {
        this.toggle.addEventListener('click', () => this.toggle);
        this.menu.querySelectorAll('a, button').forEach(item => {
            item.addEventListener('click', () => this.close());
        });
    }
    
    toggle() {
        this.menu.classList.toggle('active');
        this.toggle.classList.toggle('active');
    }
    
    close() {
        if (window.innerWidth < 600) {
            this.menu.classList.remove('active');
            this.toggle.classList.remove('active');
        }
    }
}

// Utilisation
const menu = new MobileMenu('#menuToggle', '#navMenu');
```

### 4. Scroll Smoothing Touch
```javascript
// Ajouter momentum scrolling sur iOS
function enableMomentumScrolling(element) {
    element.style.WebkitOverflowScrolling = 'touch';
}

// Utilisation
const tables = document.querySelectorAll('.table-wrapper');
tables.forEach(table => enableMomentumScrolling(table));
```

### 5. Prévention du Zoom Accidentel
```javascript
// Empêcher le zoom au double-tap
let lastTouchEnd = 0;
document.addEventListener('touchend', function(event) {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);
```

### 6. Gestion du Keyboard sur Mobile
```javascript
class MobileKeyboardHandler {
    constructor() {
        this.isKeyboardOpen = false;
        this.originalHeight = window.innerHeight;
        
        window.addEventListener('resize', () => this.handleResize());
    }
    
    handleResize() {
        const currentHeight = window.innerHeight;
        
        if (currentHeight < this.originalHeight * 0.75) {
            this.isKeyboardOpen = true;
            this.onKeyboardOpen();
        } else {
            this.isKeyboardOpen = false;
            this.onKeyboardClose();
        }
    }
    
    onKeyboardOpen() {
        // Faire remonter le formulaire
        document.body.classList.add('keyboard-open');
    }
    
    onKeyboardClose() {
        document.body.classList.remove('keyboard-open');
    }
}

new MobileKeyboardHandler();
```

### 7. Touch Feedback Utile
```javascript
class TouchFeedback {
    static initElement(element) {
        element.addEventListener('touchstart', () => {
            element.style.opacity = '0.7';
        });
        
        element.addEventListener('touchend', () => {
            element.style.opacity = '1';
        });
    }
    
    static initAll(selector) {
        document.querySelectorAll(selector).forEach(el => {
            this.initElement(el);
        });
    }
}

// Utilisation
TouchFeedback.initAll('button, a.btn');
```

## HTML Snippets

### 1. Meta Tags Complets
```html
<head>
    <!-- Viewport -->
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    
    <!-- App Meta (PWA) -->
    <meta name="theme-color" content="#6366f1">
    <meta name="mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="default">
    <meta name="apple-mobile-web-app-title" content="Commerce Artisanal">
    
    <!-- Autres -->
    <meta name="description" content="Application de gestion pour commerce artisanal">
    <meta name="keywords" content="commerce, artisanal, gestion, ventes">
</head>
```

### 2. Input Mobile-Friendly
```html
<!-- Text -->
<input type="text" inputmode="text" placeholder="Nom complet">

<!-- Email -->
<input type="email" inputmode="email" placeholder="Email">

<!-- Phone -->
<input type="tel" inputmode="tel" placeholder="06 12 34 56 78">

<!-- Number -->
<input type="number" inputmode="numeric" placeholder="Quantité">

<!-- Search -->
<input type="search" inputmode="search" placeholder="Rechercher...">
```

### 3. Accessible Menu Mobile
```html
<button class="menu-toggle" id="menuToggle" aria-label="Menu" aria-expanded="false" aria-controls="navMenu">
    ☰
</button>

<nav class="nav-menu" id="navMenu" aria-label="Navigation principale">
    <button class="nav-btn" data-page="dashboard" aria-current="page">
        <span>📊</span>
        <span>Tableau de bord</span>
    </button>
    <!-- ... autres items ... -->
</nav>
```

### 4. Form Container Mobile
```html
<div class="form-group">
    <label for="fieldId">Label:</label>
    <input 
        id="fieldId" 
        type="text" 
        required 
        autocomplete="on"
        aria-describedby="fieldHelp"
    >
    <small id="fieldHelp">Texte d'aide optionnel</small>
</div>
```

### 5. Button Types pour Mobile
```html
<!-- Primaire (Action) -->
<button class="btn btn-primary">Action principale</button>

<!-- Secondaire (Annuler) -->
<button class="btn btn-secondary">Annuler</button>

<!-- Succès (Confirmer) -->
<button class="btn btn-success">Confirmer</button>

<!-- Danger (Supprimer) -->
<button class="btn btn-danger" aria-label="Supprimer l'élément">Supprimer</button>
```

## SCSS/SASS Snippets

### 1. Mixin Responsive
```scss
@mixin mobile {
    @media (max-width: 599px) {
        @content;
    }
}

@mixin tablet {
    @media (min-width: 600px) and (max-width: 899px) {
        @content;
    }
}

@mixin desktop {
    @media (min-width: 900px) {
        @content;
    }
}

// Utilisation
.element {
    @include mobile {
        width: 100%;
    }
    
    @include tablet {
        width: 50%;
    }
    
    @include desktop {
        width: 33.333%;
    }
}
```

### 2. Mixin Touch
```scss
@mixin touch-target {
    min-height: 44px;
    min-width: 44px;
}

@mixin hover-capable {
    @media (hover: hover) {
        &:hover {
            @content;
        }
    }
}

@mixin touch-only {
    @media (hover: none) {
        @content;
    }
}
```

## Performance Tips

### 1. Lazy Loading Images
```html
<img src="placeholder.jpg" data-src="real.jpg" loading="lazy" alt="Description">
```

### 2. Optimiser les Assets
```javascript
// Code Splitting
if (window.innerWidth < 600) {
    // Charger CSS mobile uniquement
    loadStylesheet('mobile.css');
}
```

### 3. Monitoring Performance
```javascript
// Web Vitals
if ('PerformanceObserver' in window) {
    const observer = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
            console.log(`${entry.name}: ${entry.duration}ms`);
        });
    });
    
    observer.observe({ entryTypes: ['navigation', 'resource'] });
}
```

---

**Collection de Snippets** : Commerce Artisanal  
**Mise à jour** : 22 Avril 2026  
**Compatibilité** : Mobile-First, Responsive
