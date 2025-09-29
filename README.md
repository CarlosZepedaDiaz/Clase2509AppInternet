# Arquitectura de Desarrollo Web - Presentación Interactiva

Una presentación web estática que explica en profundidad la arquitectura de desarrollo web con frontend, backend y base de datos.

## 🚀 Cómo abrir la presentación

### Opción 1: Abrir directamente en el navegador
1. Navega hasta la carpeta `site/`
2. Haz doble clic en `index.html`
3. Se abrirá automáticamente en tu navegador predeterminado

### Opción 2: Servidor local (recomendado)
Para evitar problemas de CORS y obtener la mejor experiencia:

```bash
# Con Python 3
cd site/
python -m http.server 8000

# Con Node.js (si tienes npx)
cd site/
npx serve .

# Con PHP
cd site/
php -S localhost:8000
```

Luego abre: `http://localhost:8000`

## 🎯 Navegación

### Controles de teclado
- **Flechas ← →**: Navegar entre slides
- **Espacio**: Siguiente slide
- **Esc**: Vista general de slides
- **M**: Mostrar/ocultar índice lateral
- **T**: Cambiar tema claro/oscuro
- **F**: Pantalla completa
- **?**: Mostrar ayuda de teclado

### Controles visuales
- **Índice lateral**: Clic en ☰ o presiona M
- **Botón tema**: Clic en 🌙 para cambiar tema
- **Barra de progreso**: Muestra el avance en la presentación
- **Navegación**: Flechas en pantalla o gestos táctiles

## 📄 Exportar a PDF

### Método 1: Imprimir desde el navegador
1. Abre la presentación en Chrome o Firefox
2. Presiona `Ctrl+P` (Windows) o `Cmd+P` (Mac)
3. Selecciona "Guardar como PDF"
4. En opciones avanzadas, selecciona "Más configuraciones"
5. Marca "Gráficos de fondo"
6. Guarda el PDF

### Método 2: URL especial para PDF
1. Abre: `http://localhost:8000/?print-pdf`
2. Espera a que cargue completamente
3. Presiona `Ctrl+P` y guarda como PDF

### Método 3: Herramientas especializadas
```bash
# Con Puppeteer (requiere Node.js)
npm install -g decktape
decktape reveal http://localhost:8000 presentacion.pdf

# Con wkhtmltopdf
wkhtmltopdf --page-size A4 --orientation Landscape http://localhost:8000 presentacion.pdf
```

## 📁 Estructura del proyecto

```
site/
├── index.html              # Archivo principal de la presentación
├── styles/
│   └── custom.css          # Estilos personalizados
├── assets/
│   └── presentation.js     # Lógica de la presentación
└── README.md              # Este archivo
```

## 🎨 Características

### Contenido
- **16 secciones principales** cubriendo toda la arquitectura web
- **Diagramas Mermaid** integrados para visualización
- **Ejemplos de código** con sintaxis resaltada
- **Checklists** y tablas de referencia
- **Glosario** completo de términos
- **Preguntas de repaso** con respuestas

### Funcionalidades
- **Responsive**: Se adapta a diferentes tamaños de pantalla
- **Tema claro/oscuro**: Cambio dinámico de tema
- **Navegación avanzada**: Índice lateral, atajos de teclado
- **Progreso visual**: Barra de progreso y contador de slides
- **Accesibilidad**: Alto contraste, navegación por teclado
- **Impresión**: Optimizado para exportar a PDF

### Tecnologías utilizadas
- **Reveal.js**: Framework de presentaciones
- **Mermaid**: Diagramas y gráficos
- **Highlight.js**: Resaltado de sintaxis
- **CSS Grid/Flexbox**: Layout responsive
- **Vanilla JavaScript**: Sin dependencias adicionales

## 🎓 Contenido de la presentación

1. **Portada y Objetivos** - Introducción y metas de aprendizaje
2. **Visión General** - Arquitectura de alto nivel
3. **Ciclo de Petición** - Flujo completo de una request
4. **Frontend** - SPA, routing, estado y API client
5. **Backend: Routing** - REST, controladores y responses
6. **Servicios** - Lógica de negocio y casos de uso
7. **Acceso a Datos** - Repositorios, ORM y base de datos
8. **Middlewares** - Autenticación, validación y seguridad
9. **Contratos API** - OpenAPI, versionado y documentación
10. **Flujo End-to-End** - Ejemplo completo con diagramas
11. **Patrones vs Anti-patrones** - Buenas y malas prácticas
12. **Desarrollo y Operación** - Workflow y observabilidad
13. **Glosario** - Definiciones de términos técnicos
14. **Preguntas de Repaso** - Evaluación del conocimiento
15. **Conclusiones** - Resumen y próximos pasos

## 🔧 Personalización

### Cambiar colores del tema
Edita las variables CSS en `styles/custom.css`:

```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --accent-color: #f093fb;
}
```

### Añadir nuevos slides
1. Agrega una nueva `<section>` en `index.html`
2. Actualiza el índice lateral
3. Ajusta la numeración en `presentation.js`

### Modificar diagramas
Los diagramas Mermaid se pueden editar directamente en el HTML:

```html
<div class="mermaid">
graph TD
    A[Nuevo Nodo] --> B[Otro Nodo]
</div>
```

## 📱 Compatibilidad

### Navegadores soportados
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

### Dispositivos
- Desktop (recomendado)
- Tablet (funcional)
- Mobile (básico)

## 🐛 Solución de problemas

### La presentación no carga
- Verifica que todos los archivos estén en la carpeta `site/`
- Usa un servidor local en lugar de abrir directamente
- Revisa la consola del navegador para errores

### Los diagramas no aparecen
- Asegúrate de tener conexión a internet (Mermaid se carga desde CDN)
- Espera unos segundos para que carguen completamente
- Refresca la página

### El PDF no se ve bien
- Usa la URL `?print-pdf` para mejor formato
- Asegúrate de incluir gráficos de fondo
- Prueba con diferentes navegadores

## 📞 Soporte

Esta presentación es completamente estática y no requiere mantenimiento. Todos los ejemplos son ilustrativos y no ejecutan código real.

Para modificaciones o mejoras, edita directamente los archivos HTML, CSS y JavaScript incluidos.

---

**Versión**: 1.0  
**Última actualización**: 2025  
**Licencia**: Uso educativo