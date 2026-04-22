# 🎨 Guide Mobile-First - Commerce Artisanal

## 🚀 Démarrage Rapide

### Tester l'App sur Mobile
1. Ouvrir dans le navigateur mobile
2. Verifier que le hamburger menu apparait < 600px
3. Tester les formulaires sur petit écran
4. Vérifier orientation paysage (landscape mode)

## 📐 Responsive Breakpoints

### Mobile (par défaut)
```
Largeur : < 600px
- Menu hamburger ☰
- 1 colonne grid
- Full-width inputs
- Padding réduit
```

### Tablette
```
Largeur : 600px - 899px
- Menu horizontal
- 2 colonnes grids
- Inputs 50% width
- Padding normal
```

### Desktop
```
Largeur : ≥ 900px
- Menu complet
- 4 colonnes dashboard
- 3 colonnes settings
- Full padding
```

## 🎯 Recommandations d'Usage

### Pour les Développeurs

1. **Ajouter de nouveaux éléments**
   ```css
   /* Mobile first */
   .element {
       width: 100%;
       padding: var(--spacing-sm);
   }
   
   /* Tablette */
   @media (min-width: 600px) {
       .element {
           width: 50%;
       }
   }
   
   /* Desktop */
   @media (min-width: 900px) {
       .element {
           width: 33.333%;
       }
   }
   ```

2. **Toujours utiliser les variables CSS**
   ```css
   --spacing-xs: 0.5rem   /* 8px */
   --spacing-sm: 1rem     /* 16px */
   --spacing-md: 1.5rem   /* 24px */
   --spacing-lg: 2rem     /* 32px */
   ```

3. **Touches minimales de 44x44px**
   ```css
   button, a {
       min-height: 44px;
       min-width: 44px;
   }
   ```

### Pour les Utilisateurs Mobiles

1. **Navigation**
   - Touchez ☰ pour ouvrir/fermer le menu
   - Swipe à droite pour parfois fermer (navigateur standard)

2. **Formulaires**
   - Les clavier s'adaptent au type d'input
   - Les selects ont des icônes visuelles
   - Les inputs ne zoomént pas accidentellement

3. **Tables**
   - Swipez horizontalement pour voir plus
   - Font adaptée pour petits écrans

## 🔍 Vérification de Qualité

### Checklist Mobile
- [ ] Menu hamburger visible < 600px
- [ ] Tous les boutons >= 44x44px
- [ ] Pas d'horizontal scroll sur content
- [ ] Tables scrollables avec Swipe
- [ ] Modales centrées et lisibles
- [ ] Formulaires full-width et accessibles
- [ ] Texte lisible sans zoom (> 16px)
- [ ] Contraste suffisant (WCAG AA)
- [ ] Navigation complète au clavier
- [ ] Performance fluide (<16ms par frame)

## 🛠️ Outils de Test

### Chrome DevTools
```
1. F12 → Device Toolbar (Ctrl+Shift+M)
2. Tester divers appareils
3. Throttle réseau/CPU si nécessaire
4. Lighthouse audit (F12 → Lighthouse)
```

### Sizes à Tester
- Mobile: 375px (iPhone SE)
- Mobile: 414px (iPhone 14)
- Mobile: 360px (Android classique)
- Tablette: 768px (iPad)
- Tablette: 1024px (iPad Pro)

## 📊 Performance Cibles

### Web Vitals
- **LCP** (Largest Contentful Paint): < 2.5s
- **FID** (First Input Delay): < 100ms
- **CLS** (Cumulative Layout Shift): < 0.1

### Mobile-Specific
- Time to Interactive: < 5s
- Frames per Second: 60fps
- Battery Impact: Minimal

## 🐛 Problèmes Courants et Solutions

### Problème: Page zoome accidentellement
**Solution**: Inputs ont font-size: 16px (déjà appliqué)

### Problème: Touches trop petites
**Solution**: Min-height/width 44px sur tous les boutons (déjà appliqué)

### Problème: Tables débordent
**Solution**: overflow-x: auto avec -webkit-overflow-scrolling (déjà appliqué)

### Problème: Menu reste ouvert après navigation
**Solution**: Fermeture automatique au clic (déjà appliqué)

### Problème: Clavier iOS couvre le formulaire
**Solution**: Utiliser viewport-fit + padding-bottom si nécessaire

## 💡 Prochaines Étapes Possibles

1. **Intégration PWA**
   ```javascript
   // Service Worker pour offline
   // Add to Home Screen
   // App manifest
   ```

2. **Performance**
   ```javascript
   // Lazy loading des images
   // Code splitting
   // Minification
   ```

3. **Accessibilité**
   ```html
   <!-- ARIA labels -->
   <!-- Focus management -->
   <!-- Keyboard navigation -->
   ```

4. **Analytics**
   ```javascript
   // Tracking mobile-specific metrics
   // Error reporting
   // Performance monitoring
   ```

## 📚 Ressources Utiles

- [Google Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [Google Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [MDN Mobile Web Development](https://developer.mozilla.org/en-US/docs/Mobile)
- [Can I Use](https://caniuse.com) - Feature support

## 🎓 Notes Techniques

### CSS Grid vs Flexbox
- **Flexbox** pour navigation (meilleur pour 1D)
- **Grid** pour layouts (meilleur pour 2D)
- Les deux utilisés stratégiquement dans le projet

### Touch vs Click
- Événements touch plus rapides
- Mais clic toujours nécessaire pour compatibilité
- Les navigateurs mobiles convertissent automatiquement

### Safe Area Insets
Si nécessaire pour encoches/notches:
```css
padding: env(safe-area-inset-top)
         env(safe-area-inset-right)
         env(safe-area-inset-bottom)
         env(safe-area-inset-left);
```

---

**Créé le** : 22 Avril 2026  
**Version** : 1.0 - Mobile-First Optimized  
**Auteur** : GitHub Copilot
