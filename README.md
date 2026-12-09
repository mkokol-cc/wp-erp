# wp-erp — Angular back-office on top of the WooCommerce REST API

Single-page ERP-style admin panel that uses a WooCommerce store as its backend. It manages products, orders and customers through the WooCommerce REST API v3, so no custom server is required.

> Runs in **demo mode** against a demo store. No production or client usage is claimed.

## Features present in the code

| Route | Purpose |
|---|---|
| `/home` | Analytics dashboard |
| `/productos`, `/productos/nuevo`, `/productos/editar/:id` | Product list, create, edit |
| `/pedidos`, `/pedidos/nuevo`, `/pedidos/editar/:id` | Order list, create, edit |
| `/clientes` | Customers |
| `/asistente` | Assistant page (purpose not documented in code; not verified) |
| `/configuracion`, `/usuarios` | Settings and users |

## Stack

Angular 17.3 (route-based pages), Tailwind CSS 3.4, RxJS, HTTP interceptors, WooCommerce REST API v3. One spec file.

## Architecture

```mermaid
flowchart LR
  SPA[Angular 17 SPA<br/>services · interceptors] -- "HTTPS · /wp-json/wc/v3" --> WC[WooCommerce store<br/>WordPress]
```

The API URL and authentication are defined in `src/environment/environment*.ts`.

## Run locally

```bash
npm install
npm start        # ng serve -> http://localhost:4200
npm run build    # production build
```

Point `apiUrl` at your own WooCommerce store and generate an **application password** for a dedicated user. Do not commit it.

## Known limitations

- **Credentials in a browser app are never secret.** The current design sends WooCommerce Basic Auth from the client, so the key is visible to anyone who opens the bundle. A real deployment needs a thin backend/proxy that holds the keys. This is the main architectural gap of the project.
- Demo credentials were committed in the environment files and have to be revoked (see security notes).
- Only one unit test; no CI.
- The `docs/` folder contains a prebuilt bundle rather than documentation.
