# Centro Médico San Román — Sitio web

Sitio web estático para el **Centro Médico San Román** (Trujillo, La Libertad),
construido con **React + TypeScript + Vite + Tailwind CSS + Framer Motion**.

🔗 **Dominio en producción:** https://sanroman.medikagency.com/

## ✨ Características

- **Home** animada (hero, estadísticas con contador, especialidades destacadas,
  "por qué elegirnos", cómo funciona, análisis de laboratorio populares,
  testimonios y CTA).
- **Especialidades médicas** — 8 especialidades (Medicina General, Medicina
  Interna, Ginecología, Pediatría, Gastroenterología, Odontología, Nutrición y
  Psicología) con reserva de cita por WhatsApp. Consultas desde **S/ 50**.
- **Laboratorio clínico** — catálogo de análisis con buscador (Fuse.js) y filtros
  por categoría.
- **Resultados en línea** — consulta tipo login (N° de orden + DNI) con visor de
  resultado e impresión/PDF.
  - 🔑 Demo: orden `12345`, DNI `11111111`.
- **Cotizador** — arma tu chequeo con los paquetes reales del centro
  (**Paquete Vida Sana S/67**, Chequeo de Rutina, Perfil Tiroideo, Perfil Hormonal
  Femenino), ve el total y envía el pedido por **WhatsApp**.
- **Nosotros / Sede**, **Blog** + detalle de artículo, **Contacto** (formulario que
  abre WhatsApp + mapa de la sede en El Recreo, Trujillo).
- Botón flotante de WhatsApp, navegación animada y transiciones entre páginas.

## 🛠️ Desarrollo local

```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo (http://localhost:5173/)
npm run build    # compilar para producción (genera /dist)
npm run preview  # previsualizar el build de producción
```

## 🚀 Despliegue a GitHub Pages (manual, sin GitHub Actions)

> El proyecto usa **HashRouter**, por lo que funciona en GitHub Pages sin
> configuración extra de rutas. Como se usa el dominio propio
> `sanroman.medikagency.com`, el `base` de Vite está fijado en `/` y se incluye
> el archivo `public/CNAME`.

### 1) Subir el código al repositorio

```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/<usuario>/<repo>.git
git push -u origin main
```

### 2) Publicar el sitio

```bash
npm run deploy
```

Este comando compila el proyecto y publica la carpeta `dist` en la rama
`gh-pages` (usando el paquete `gh-pages`). **No se usa GitHub Actions** — el
despliegue es 100% manual con este comando.

### 3) Activar GitHub Pages y el dominio

En GitHub: **Settings → Pages → Build and deployment**
- **Source:** *Deploy from a branch*
- **Branch:** `gh-pages` / `/ (root)` → **Save**
- **Custom domain:** `sanroman.medikagency.com` → **Save**

En el DNS de `medikagency.com`, crea un registro **CNAME**:
`sanroman` → `<usuario>.github.io`

> Cada vez que quieras actualizar el sitio: haz tus cambios, `git push` y vuelve a
> ejecutar `npm run deploy`.

## ⚙️ Configuración rápida

- **Datos de contacto / WhatsApp:** edita [`src/lib/site.ts`](src/lib/site.ts)
  (WhatsApp `922 042 082`, correo, dirección, redes sociales).
- **Especialidades:** [`src/data/especialidades.ts`](src/data/especialidades.ts).
- **Catálogo de laboratorio y paquetes:** [`src/data/analisis.ts`](src/data/analisis.ts).
- **Sede, testimonios y blog:** [`src/data/contenido.ts`](src/data/contenido.ts).
- **Resultados demo:** [`src/data/resultadosDemo.ts`](src/data/resultadosDemo.ts).
- **Colores de marca:** [`tailwind.config.js`](tailwind.config.js)
  (azul `#1B5E8C` = clave `brand.green`, teal `#2E8C99` = clave `brand.blue`).

## 🖼️ Marca e imágenes

- **Logo San Román** recreado en **SVG vectorial** (monograma "SR" + "SAN ROMÁN" /
  "CENTRO MÉDICO") en [`src/components/ui/Logo.tsx`](src/components/ui/Logo.tsx),
  `public/favicon.svg` y `public/img/isotipo.svg`.
- El **logo original** (imagen) está en `public/img/logo-san-roman.jpg`.
- Fotos de ambiente con **licencia libre** (Pexels) en `public/img/photos/`.

> ⚠️ Si usaras la URL de GitHub Pages en vez del dominio propio, actualiza el
> `base` en `vite.config.ts`, el `homepage` en `package.json` y elimina el
> `public/CNAME`.
