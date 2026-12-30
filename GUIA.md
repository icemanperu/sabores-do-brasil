# Guía de edición y publicación — Sabores do Brasil

Este sitio es **100% estático** (HTML, CSS y JavaScript). No requiere servidor, base de datos, cuentas de usuario ni pagos en línea. Todo el catálogo se administra desde un único archivo.

## Estructura del proyecto

```
sabores-do-brasil/
├── index.html      # Estructura principal, SEO y vista previa de WhatsApp
├── styles.css      # Diseño visual (colores, tipografías y adaptación móvil)
├── app.js          # Lógica del menú, filtros, carrito persistente y WhatsApp
├── data/
│   └── menu.js     # Archivo único editable (datos del negocio, textos, fotos y 20 productos)
├── images/         # Fotos optimizadas (.webp) y og-preview.jpg para compartir en WhatsApp
└── GUIA.md         # Esta guía
```

---

## 1. Cómo cambiar productos, fotos o número de WhatsApp

Abre **`data/menu.js`** con cualquier editor de texto (por ejemplo, VS Code o Bloc de notas):

### Cambiar el número de WhatsApp
En `business`:
```js
whatsappNumber: "51907277200", // Código de país + número sin espacios ni "+"
displayPhone: "907 277 200",   // Cómo se muestra en la página
```

### Agregar el logo oficial cuando esté listo
1. Guarda el logo dentro de `images/` (por ejemplo `images/logo.png`).
2. En `data/menu.js`, actualiza:
   ```js
   logoPath: "images/logo.png",
   ```

### Cambiar la foto de un producto
1. Optimiza la nueva imagen (idealmente en formato `.webp` o `.jpg`, menor a 150 KB, relación horizontal o 4:3).
2. Cópiala en la carpeta `images/` (ejemplo: `images/nueva-coxinha.webp`).
3. En `data/menu.js`, busca el producto y actualiza el campo `image`:
   ```js
   image: "images/nueva-coxinha.webp",
   ```
   > Si una foto no carga o se deja vacía, el sitio muestra automáticamente un recuadro elegante con el nombre del producto.

### Agregar o editar un producto
Dentro del arreglo `products` en `data/menu.js`, copia un bloque existente y cambia `id` (único, sin espacios ni tildes), `category` (`"salgados"`, `"bolos"` o `"sobremesas"`), `name`, `whatsappName`, `description`, `image` y `alt`.

Si un producto necesita elegir sabor o relleno (como Coxinhas o Sonhos), añade el bloque `optionGroup`:
```js
optionGroup: {
  label: "Elige el relleno",
  choices: [
    { value: "opción 1", label: "Opción 1" },
    { value: "opción 2", label: "Opción 2" },
  ],
},
```

---

## 2. Vista previa al compartir por WhatsApp

En `index.html`, cuando publiques el sitio con un dominio real (por ejemplo `https://saboresdobrasilpiura.netlify.app`), actualiza las etiquetas `og:image` y `twitter:image` con la **URL completa**:
```html
<meta property="og:image" content="https://TU-DOMINIO/images/og-preview.jpg" />
<meta property="og:url" content="https://TU-DOMINIO/" />
<meta name="twitter:image" content="https://TU-DOMINIO/images/og-preview.jpg" />
```
*(WhatsApp necesita la URL absoluta con `https://` para mostrar la miniatura correctamente al compartir el enlace).*

---

## 3. Cómo publicar el sitio gratis

Puedes elegir cualquiera de estas opciones gratuitas:

- **Netlify Drop (la más rápida):**
  1. Entra a https://app.netlify.com/drop
  2. Arrastra la carpeta completa `sabores-do-brasil`.
  3. Listo: recibirás un enlace `https://...netlify.app` para compartir por WhatsApp e Instagram.
- **GitHub Pages:**
  1. Sube los archivos a un repositorio público de GitHub.
  2. Ve a **Settings → Pages → Build and deployment → Source: Deploy from a branch (`main` / root)**.
- **Cloudflare Pages o Vercel:**
  1. Conecta el repositorio o sube la carpeta estática; no requiere comando de compilación (`build command` vacío, carpeta raíz `.`).

---

## 4. Información pendiente del negocio

Cuando cuentes con estos datos, se pueden incorporar fácilmente en `data/menu.js` y en las secciones correspondientes:

- [ ] Logo oficial
- [ ] Fotos propias definitivas (si se desea reemplazar alguna actual)
- [ ] Unidad de venta de cada producto (unidad, docena, porción, torta entera, pote)
- [ ] Cantidad mínima de pedido
- [ ] Días de anticipación según producto/cantidad
- [ ] Zonas de cobertura de delivery y costo de envío
- [ ] Horarios de atención y entregas
- [ ] Dirección o punto de recojo personal
- [ ] Métodos de pago aceptados (Yape, Plin, transferencia, efectivo)
- [ ] Redes sociales (Instagram, Facebook, TikTok)
