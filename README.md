# aeriOS Management Portal Frontend

The web interface for the Eclipse aeriOS Management Portal. It provides a unified view of the aeriOS cloud-edge-IoT continuum and lets authorized users manage domains, deployments, infrastructure elements, notifications, users, settings, and benchmarking activities.

The frontend is a Vue 3 application built with TypeScript and Pinia. It authenticates users through Keycloak, communicates with the management portal backend through HTTP and WebSocket proxies, and uses role-based route access to present the functions available to each user.

- [Management portal backend](https://github.com/eclipse-aerios/management-portal-backend)
- [aeriOS benchmarking tool](https://github.com/eclipse-aerios/benchmarking-tool)
- [Eclipse aeriOS project](https://projects.eclipse.org/projects/iot.aerios)

## Features

- **Home dashboard:** Entry point for an authenticated aeriOS user.
- **Domains and continuum:** Browse domains, infrastructure elements, and domain-related metrics.
- **Deployments:** List deployed services, inspect deployment details and components, and request new service deployments.
- **Benchmarking:** Select infrastructure elements and run or compare supported benchmarks.
- **Notifications:** Receive real-time notifications and manage the notification list.
- **User and role management:** Administrators can manage portal users, groups, and roles.
- **Settings:** Access user-facing portal settings.
- **Internationalization:** User interface translations are maintained in `src/i18n/i18n.ts`.

Access to routes is restricted by Keycloak realm roles such as Continuum administrator, Data product owner, Data consumer, aeriOS user, and Vertical deployer.

## Technology

- Vue 3
- Vue Router 4 with hash-based routing
- TypeScript
- Pinia
- Axios
- Keycloak JS
- Socket.IO
- Chart.js and vue-chartjs
- Sass
- Vue CLI 5
- Nginx for container deployment

## Prerequisites

For local development:

- Node.js 22 or a compatible supported Node.js release
- npm or Yarn
- An accessible management portal backend
- A Keycloak instance and a configured portal client

The backend is expected to be available on port `8080` and notifications on port `8082`. The frontend development server runs on port `8081`.

## Local development

Install dependencies:

```bash
npm install --legacy-peer-deps
```

For Yarn:

```bash
yarn install
```

Start the development server:

```bash
npm run serve
```

Or:

```bash
yarn serve
```

Open `http://localhost:8081`.

The Vue development server proxies:

- `/portal-backend` to `http://localhost:8080`
- `/notifications` to `http://localhost:8082`, including WebSocket upgrade support

The backend must therefore be running and reachable before the portal pages can load their data.

### Build and lint

Create a production build in `dist/`:

```bash
npm run build
```

Run the configured ESLint checks:

```bash
npm run lint
```

Yarn equivalents are available as `yarn build` and `yarn lint`.

## Configuration

### Keycloak

The application loads its Keycloak configuration at runtime from `/keycloak.json`.

The development configuration is in [`public/keycloak.json`](public/keycloak.json). It includes:

- Realm
- Keycloak authentication server URL
- Portal client/resource ID
- SSL requirement
- PKCE method

Before deploying, replace this file or mount an environment-specific `keycloak.json` with values that match your Keycloak realm and portal client. The Docker and Helm deployment configurations replace the file at runtime.

The default development client is named `dashboard` and expects the redirect URL `http://localhost:8081`.

### Backend endpoints

The environment files define endpoint path segments:

| Variable | Default | Used for |
| --- | --- | --- |
| `VUE_APP_DOMAINS_ENDPOINT` | `continuumdata` | Domain and infrastructure element APIs |
| `VUE_APP_DEPLOYMENTS_ENDPOINT` | `deployments` | Deployment APIs |
| `VUE_APP_NOTIFICATIONS_ENDPOINT` | `notifications` | Notification APIs and WebSocket data |

These values are compiled at build time. Changes require rebuilding the application.

The files `.env` and `.env.production` contain the default values. Firebase variables are optional and may be supplied when analytics or Firestore event storage is enabled.

## Docker

Build the frontend image:

```bash
docker build -t management-portal-frontend .
```

Run the frontend container by itself:

```bash
docker run --rm -p 80:80 management-portal-frontend
```

For a frontend-and-backend deployment, use the sample Compose configuration:

```bash
cd docker
docker compose up
```

The Compose setup publishes the frontend on port `80`. It mounts:

- `docker/config/keycloak.json` as the runtime Keycloak configuration
- `docker/config/managementportal.conf` as the Nginx proxy configuration

The Nginx configuration forwards `/portal-backend/` to the backend API and `/notifications/` to the notification service, including WebSocket upgrades.

TLS certificate volumes and Nginx TLS configuration are present in the Docker directory but disabled in the default Compose file.

## Helm

A Helm chart for the frontend and backend is available in [`helm-chart/`](helm-chart).

Review [`helm-chart/values.yaml`](helm-chart/values.yaml), especially:

- Frontend and backend image settings
- Keycloak realm, URL, and client values
- Backend service URLs and environment variables
- Ingress hostname, TLS, and certificate settings
- Service ports and node placement options

Install or upgrade the chart:

```bash
helm upgrade --install management-portal ./helm-chart
```

Enable the ingress and configure a hostname when deploying outside a local cluster:

```bash
helm upgrade --install management-portal ./helm-chart \
  --set frontend.ingress.enabled=true \
  --set frontend.ingress.hostname=portal.example.org
```

The chart creates ConfigMaps for the runtime Keycloak and Nginx configurations. It also supports HTTP/TLS service configuration and an optional ingress.

## Application structure

```text
src/
  components/      Vue views and reusable portal components
  i18n/            Interface translations
  services/        Authentication and application services
  stores/          Pinia stores for portal state and API access
  constants/       Shared roles and application constants
  sass/            Global styles and themes
  router.ts        Route definitions and role guards
  main.ts          Application bootstrap
public/            Static files and runtime keycloak.json
docker/            Docker Compose and runtime Nginx configuration
helm-chart/        Kubernetes Helm deployment
```

Backend communication is centralized in the Pinia stores and Axios calls. Authenticated requests receive the Keycloak access token through the Axios interceptor in `src/stores/loader.ts`.

## Routes

The application uses hash history and includes routes for:

| Route | Purpose |
| --- | --- |
| `/` | Home |
| `/domains` | Domains list and domain details |
| `/continuum` | Continuum and infrastructure element view |
| `/deployments` | Deployment list, details, and deployment creation |
| `/benchmark` | Benchmark selection and comparison |
| `/notifications` | Notifications |
| `/users` | User and role administration |
| `/settings` | Portal settings |
| `/unauthorized` | Unauthorized access state |

Route authorization is enforced in `src/router.ts` using Keycloak realm roles.

## Troubleshooting

- **Login redirects fail:** Confirm the Keycloak client redirect URI, realm, and `resource` values match `keycloak.json`.
- **The frontend cannot reach the backend:** Verify the backend ports and proxy configuration. Development uses `localhost:8080`; Docker and Kubernetes use service-based Nginx proxies.
- **Real-time notifications do not appear:** Verify that `/notifications/` proxies to the notification service and that WebSocket upgrade headers are enabled.
- **The default route or assets are missing:** The application uses hash routing and should be served by Nginx or the development server as a single-page application.
- **A route is redirected or hidden:** Check that the authenticated Keycloak account has the realm role required by `src/router.ts`.

## Contributing

Before contributing, review:

- [CONTRIBUTING.md](CONTRIBUTING.md)
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)
- [SECURITY.md](SECURITY.md)

Contributions are governed by the Eclipse Foundation terms and Eclipse Contributor Agreement described in `CONTRIBUTING.md`.

## License

This project is licensed under the Apache License, Version 2.0. See [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md).
