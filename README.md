# ABC Electrical Contracting Corp

Sitio web corporativo y formulario de solicitud de cotización eléctrica con soporte bilingüe (**Inglés / Español**), construido con HTML5, CSS3 y JavaScript puro, integrado con **Google Apps Script** para la recepción de solicitudes.

## Tabla de contenido

- [Objetivo del proyecto](#objetivo-del-proyecto)
- [Pila tecnológica](#pila-tecnológica)
- [Requisitos del entorno](#requisitos-del-entorno)
- [Puesta en marcha local](#puesta-en-marcha-local)
- [Organización de archivos](#organización-de-archivos)
- [Funcionalidades principales](#funcionalidades-principales)
- [Integración con Google Apps Script](#integración-con-google-apps-script)
- [Internacionalización (EN / ES)](#internacionalización-en--es)
- [Solución de problemas](#solución-de-problemas)
- [Contacto](#contacto)

## Objetivo del proyecto

- Presentar la información corporativa de **ABC Electrical Contracting Corp** (misión, visión, servicios residenciales, comerciales e industriales, galería de proyectos y datos de contacto).
- Recopilar solicitudes de cotización mediante un formulario web (`cotizacion.html`) con datos de contacto, dirección y detalles eléctricos de la propiedad.
- Permitir cambiar el idioma de la interfaz entre **inglés** y **español** en tiempo real desde ambas páginas.

## Pila tecnológica

- **HTML5**: estructura semántica, formularios nativos e íconos SVG de banderas.
- **CSS3**: variables `:root`, Flexbox, Grid, *media queries*, *toggle* animado y estilos de modal.
- **JavaScript (Vanilla JS)**: diccionarios de traducción y actualización dinámica del DOM.
- **Google Apps Script**: endpoint Web App para recibir el envío `POST` del formulario.

## Requisitos del entorno

- Un navegador web moderno.
- No requiere instalación de paquetes ni herramientas de compilación.

## Puesta en marcha local

1. Clona o descarga el repositorio.
2. Abre `principal.html` directamente en el navegador o levanta un servidor local desde la carpeta del proyecto (por ejemplo, con la extensión **Live Server** de VS Code o con `python -m http.server 5500`).

## Organización de archivos

```text
.
├── principal.html              # Página principal corporativa
├── cotizacion.html             # Formulario de solicitud de cotización
├── css/
│   ├── Diselo_Principal.css    # Estilos de principal.html
│   └── Diseño_Cotizacion.css   # Estilos de cotizacion.html
├── Js/
│   ├── Lenguaje_princ.js       # Traducciones EN/ES para principal.html
│   └── Lenguaje_form.js        # Traducciones EN/ES para cotizacion.html
└── IMG/                        # Imágenes de proyectos y fondos
