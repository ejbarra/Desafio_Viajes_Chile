# Viajes Chile
 
Landing page de la agencia de viajes "Viajes Chile", desarrollada como prueba final del módulo de Fundamentos de Desarrollo Front-End.
 
## Recursos utilizados
 
| Recurso | Versión | CDN |
|---|---|---|
| Bootstrap CSS | 5.3.8 | https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css |
| Bootstrap JS Bundle | 5.3.8 | https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js |
| Font Awesome | 6.5.2 | https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css |
| Google Fonts | — | Montserrat (300, 400, 500, 700) |
 
## Componentes Bootstrap utilizados
 
### Sin JavaScript
 
1. **Grid system** (`container`, `row`, `col-*`, `g-*`)
2. **Cards** en la sección Destacados
3. **Forms** (`form-control`, `form-label`) en la sección Contacto
4. **Navbar**
5. **Buttons**
6. **Utilities** (`text-*`, `bg-*`, `d-*`, `py-*`, `mb-*`, `align-items-*`, etc.)
### Con JavaScript
 
1. **Carousel** en el hero con auto-play e indicadores
2. **Tooltips** en los íconos de redes sociales del footer
3. **Collapse** del navbar (menú hamburguesa en mobile)
## Estructura del proyecto
 
```
viajes-chile/
├── index.html
├── README.md
└── assets/
    ├── css/style.css
    ├── js/script.js
    └── img/
        ├── viajes.svg          (logo)
        ├── carousel1.jpg
        ├── carousel2.jpg
        ├── carousel3.jpg
        ├── card1.jpg
        ├── card2.jpg
        ├── card3.jpg
        └── card4.jpg
```
 
## Características técnicas
 
- Diseño responsivo (Mobile First) con breakpoints de Bootstrap.
- Sección "¿Quiénes Somos?" oculta en pantallas menores a 768px (`d-none d-md-block`).
- Smooth scroll nativo vía CSS (`scroll-behavior: smooth`) con offset para el navbar fixed (`scroll-padding-top`).
- Etiquetas semánticas HTML5 (`header`, `nav`, `main`, `section`, `article`, `footer`).
- Variables CSS para la paleta de colores.

## Demo

GitHub pages: _(https://ejbarra.github.io/Desafio_Viajes_Chile/)_
