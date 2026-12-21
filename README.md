# Peluchin Store

Tienda de recargas gamer. Esta primera versión incluye la portada y la página de **Free Fire** (diamantes y membresías), carrito y envío del pedido por **WhatsApp**.

Es un **sitio estático** (HTML + CSS + JavaScript, sin build). Por eso se publica en Vercel sin configuración especial.

## Estructura

```
peluchin-store/
├── index.html        Páginas (portada y Free Fire) y panel "Tu pedido"
├── css/styles.css    Estilos (tema oscuro morado / azul / cian)
├── js/app.js         Productos, precios, carrito y mensaje de WhatsApp
├── assets/           Logo, fondo de Free Fire e imágenes de los paquetes
├── package.json
├── vercel.json
└── .gitignore
```

## Probarlo en tu computadora

Necesitas tener Node.js instalado.

```bash
npm run dev
```

Abre http://localhost:3000. También puedes abrir `index.html` directamente en el navegador.

## Publicarlo en Vercel

1. Sube esta carpeta a un repositorio de GitHub (el contenido debe quedar en la raíz del repositorio, con `index.html` visible).
2. En https://vercel.com entra con GitHub y elige **Add New → Project**.
3. Importa tu repositorio.
4. En **Framework Preset** deja **Other**. No pongas Build Command ni Output Directory.
5. Pulsa **Deploy**.

Cada cambio que subas a GitHub se publica solo.

## Cómo editar

Todo se cambia en `js/app.js`:

- **Precios y paquetes:** las listas `D` (diamantes) y `P` (membresías). Cada línea es `["nombre", precio, imagen]`.
- **Número de WhatsApp:** busca `51925754519` (aparece en `js/app.js` y en `index.html`) y cámbialo por el tuyo, con código de país y sin `+`.
- **Imágenes:** reemplaza los archivos de `assets/` conservando el mismo nombre.
- **Juegos:** la lista `G` controla los juegos de la portada. Solo Free Fire tiene página por ahora.

## Lo que todavía no hace

- **No guarda los pedidos.** El pedido sale solo como mensaje de WhatsApp; el código de pedido (PS-XXXXXX) se genera en el navegador y no se puede consultar después.
- **No hay panel de administración.** Los precios se cambian editando el código.
- **No verifica el ID del jugador.** Revisa el ID antes de hacer la recarga.
- **No procesa pagos.** El pago se coordina por WhatsApp.

Siguiente etapa recomendada: base de datos y panel de administración con Supabase.
