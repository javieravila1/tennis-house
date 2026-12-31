# Tennis House — Catálogo Link-in-Bio + Pedido por WhatsApp

Tienda minimalista de estética club de tenis diseñada para el enlace del perfil de Instagram. Permite explorar categorías, elegir variantes (talla de grip, encordado, color, superficie), armar un carrito persistente, aplicar cupones y enviar el pedido estructurado directamente a WhatsApp.

## Categorías incluidas

- **Raquetas** (con selección de grip `L2`/`L3` y servicio de encordado opcional)
- **Grips** (overgrips táctiles, secos pack ahorro y grip base de cuero sintético)
- **Antivibradores**
- **Protectores de raqueta**
- **Pelotas** (All Court / Clay y pack torneo)
- **Muñequeras**
- **Forros para raquetas** (individual térmico y raquetero de 6 raquetas)

## Cómo ejecutar localmente

```bash
pnpm install
pnpm dev
```

Para generar la compilación de producción:

```bash
pnpm build
pnpm preview
```

## Personalizar tu tienda (1 solo archivo)

Edita [`src/config/store.ts`](./src/config/store.ts) para cambiar:

- `whatsappNumber`: tu número de WhatsApp con código de país (solo dígitos, sin `+` ni espacios).
- `instagramUrl` y `handle`: enlace a tu cuenta de Instagram.
- `currency`: símbolo, código y formato de precios.
- `shipping`: tarifa estándar, monto mínimo para envío gratis, tiempos y punto de retiro.
- `promoCodes`: cupones activos (incluye `TENNIS10` y `MATCHPOINT` como ejemplo).
- `paymentMethods`: métodos de pago que verá el cliente.

## Editar productos e imágenes

- El catálogo completo vive en [`src/data/products.ts`](./src/data/products.ts).
- Las imágenes viven en `public/images/`. Puedes reemplazar cualquiera de los archivos `.jpg` o `.svg` por tus propias fotografías de producto manteniendo el mismo nombre (o actualizando el campo `image` en `src/data/products.ts`).
- Cada producto soporta enlace directo para compartir en historias o mensajes de Instagram: `https://tu-dominio.com/?producto=<slug>`.

## Publicar gratis y poner en tu bio de Instagram

1. Sube esta carpeta a un repositorio de GitHub.
2. Importa el repositorio en **Vercel** o **Netlify** (detectan Vite automáticamente).
   - Build command: `pnpm build`
   - Output directory: `dist`
3. Copia la URL generada y pégala en el campo **Enlace / Sitio web** de tu perfil de Instagram.
