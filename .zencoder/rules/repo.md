---
description: Repository Information Overview
alwaysApply: true
---

# Repository Information Overview

## Repository Summary
This repository hosts two npm-managed JavaScript projects: a root-level Node.js service presenting simple database connectivity scripts and a nested Create React App front-end focused on a login/sign-up interface. The backend scripts illustrate direct interactions with MySQL-style pooling and the PostgreSQL client, using hard-coded credentials intended for local experimentation. The React application supplies UI components, asset management, and test tooling through CRA defaults, enabling interactive demos of authentication flows. Both projects rely on npm lockfiles to stabilize dependency resolution across installations and share no build tooling or runtime integration between them.

## Repository Structure
- **database.js**: Node script constructing a MySQL connection pool and running a `SELECT * FROM practice.users` query.
- **databasepg.js**: Node script using `pg.Client` to query a PostgreSQL `users` table and log result rows before closing the connection.
- **package.json**: Root project manifest defining the `devStart` script, main entry file, and dependency list (`package.json:1-18`).
- **package-lock.json**: npm-generated lockfile pinning exact versions of root dependencies.
- **node_modules/**: Installed packages for the root Node service, including `pg` and `nodemon` tooling.
- **login/**: Self-contained Create React App project providing the login UI (`login/package.json`, `login/src`, and `login/public`).
- **login/package.json**: CRA manifest with React, testing-library, and `react-scripts` dependencies (`login/package.json:1-32`).
- **login/package-lock.json**: Lockfile freezing versions for the CRA project.
- **login/src/**: React source tree comprising `App.js`, `index.js`, the `Components` directory, supporting stylesheets, web vitals helper, and testing setup.
- **login/public/**: CRA static assets (HTML template, favicon, manifest) used during builds and served by the development server.
- **login/node_modules/**: Dependencies installed for the CRA project, including Babel, Webpack, and React tooling.
- **login/.gitignore & root .gitignore**: Default ignore rules for Node and CRA artifacts.

### Main Repository Components
- **Root Node Service**: Lightweight scripts executed with Node, demonstrating database connectivity patterns without an HTTP interface or application framework.
- **login React App**: Front-end project created with CRA, rendering a stateful login component that toggles between login and sign-up views and bundles assets for delivery via the CRA dev server or production build output.

## Projects

### Root Node Service
**Configuration File**: `package.json`

#### Language & Runtime
**Language**: JavaScript targeting Node.js.  
**Version**: Not specified; requires a Node runtime supporting CommonJS `require` syntax (typically Node 14+).  
**Build System**: None; scripts execute directly via the Node interpreter.  
**Package Manager**: npm (lockfile `package-lock.json` confirms npm usage).  

#### Dependencies
**Main Dependencies**:
- `pg@^8.16.3` – PostgreSQL driver furnishing `Client` and pooling APIs.

**Development Dependencies**:
- `nodemon@^3.1.10` – File-watching runner hooked to the `devStart` script for rapid iteration.

**Additional Notes**:
- `database.js` imports `{Createpool}` from `mysql`, but no `mysql` dependency is declared; installing `mysql` or `mysql2` is necessary for that script to run without runtime errors.
- Credentials for database connections are hard-coded, so environment variable substitution should be introduced before non-local deployments.

#### Main Files & Entry Points
- **database.js** (`database.js:1-12`): Instantiates a MySQL connection pool with host `localhost`, user `root`, and password `pioneer100`, then executes `SELECT * FROM practice.users` through `pool.query`, logging the response object.
- **databasepg.js** (`databasepg.js:1-18`): Configures `pg.Client` with local credentials, connects immediately, issues `SELECT * FROM users`, prints retrieved rows or error messages, and calls `client.end()` to close the connection.
- **package.json** (`package.json:1-18`): Declares `main: "database.js"`, `devStart: nodemon database.js`, and a placeholder `test` script that exits with an error.

#### Build & Installation
```bash
npm install
npm run devStart
node databasepg.js
```

#### Usage & Operations
1. Update credential blocks in `database.js` and `databasepg.js` to match target database hosts, users, and passwords.
2. Run `npm run devStart` to execute `database.js` under `nodemon`, enabling auto-restarts when the script changes.
3. Execute `node databasepg.js` for ad hoc PostgreSQL queries; `pg` manages connection lifecycle within the script.
4. Capture query results from stdout or extend scripts with structured logging before integrating into larger systems.

#### Configuration & Environment
- **Database Credentials**: Currently embedded in source; externalize secrets using `.env` or system variables for secure environments.
- **Driver Availability**: Ensure the `mysql` package is installed if the MySQL example should run alongside the PostgreSQL script. Without it, `require('mysql')` will throw.
- **Error Handling**: Both scripts merely log errors; consider augmenting with retries or rejection handling when integrating into production-grade services.

#### Testing
**Framework**: None configured; the default `npm test` command prints `"Error: no test specified"` from `package.json`.  
**Test Location**: No test files exist under the root project.  
**Run Command**:
```bash
npm test
```
(This exits immediately with status 1 due to the placeholder script.)

### login React App
**Configuration File**: `login/package.json`

#### Language & Runtime
**Language**: JavaScript with React components.  
**Version**: React `^19.2.0`; tooling anchored by `react-scripts@5.0.1` (Webpack 5/Babel 7).  
**Build System**: Create React App (managed scripts for build, start, test, eject).  
**Package Manager**: npm (`login/package-lock.json` locks dependency graph).  
**Framework**: CRA default configuration with ESLint presets `react-app` and `react-app/jest`.  

#### Dependencies
**Main Dependencies**:
- `react@^19.2.0`
- `react-dom@^19.2.0`
- `react-scripts@5.0.1`
- `web-vitals@^2.1.4`

**Development Dependencies**:
- `@testing-library/react@^16.3.0`
- `@testing-library/dom@^10.4.1`
- `@testing-library/jest-dom@^6.9.1`
- `@testing-library/user-event@^13.5.0`

#### Structure & Entry Points
- **src/index.js** (`login/src/index.js:1-16`): Bootstraps the React application by creating a root with `ReactDOM.createRoot`, rendering `<App />` within `React.StrictMode`, and invoking `reportWebVitals()` for optional performance logging.
- **src/App.js** (`login/src/App.js:1-13`): Imports `Login` component and renders it as the primary view, applying global styles from `App.css`.
- **src/Components/Login/Login.jsx** (`login/src/Components/Login/Login.jsx:1-35`): Manages `action` state to toggle between "Login" and "Sign Up", conditionally renders form inputs, and wires click handlers that switch modes while referencing local JPEG assets.
- **src/Components/Login/Login.css**: Provides layout, typography, and color styling for the login/sign-up UI.
- **src/Components/Assets/**: JPEG imagery (`name.jpg`, `email.jpg`, `password.jpg`, etc.) used as visual accents within the form inputs.
- **src/App.test.js**: CRA starter test verifying that the default "learn react" link renders when `<App />` mounts.
- **src/setupTests.js**: Imports `@testing-library/jest-dom` to extend Jest matchers for DOM assertions.
- **src/reportWebVitals.js**: CRA helper allowing developers to pass metrics to analytics endpoints during runtime.
- **public/index.html**: HTML template providing the root `<div id="root">` mount point; unchanged from CRA defaults to maintain compatibility with `react-scripts`.

#### Build & Installation
```bash
cd login
npm install
npm start
npm run build
npm test
npm run eject
```

#### Usage & Operations
1. Run `npm start` inside `login/` to launch the CRA development server on port 3000 with hot module replacement.
2. Execute `npm run build` to produce an optimized production bundle under `login/build/`, ready for static hosting.
3. Use `npm test` for Jest-driven watch mode, relying on CRA configuration and `setupTests.js` for matcher extensions.
4. Trigger `npm run eject` only if manual control over Webpack, Babel, and ESLint configurations is required; the operation is irreversible.
5. Maintain asset paths under `src/Components/Assets` because the `Login` component imports specific filenames directly.

#### Configuration & Environment
- **ESLint**: CRA config extends `react-app` and `react-app/jest`, enforcing JSX linting and Jest globals without custom rules.
- **Browserslist**: Production targets `>0.2%`, `not dead`, `not op_mini all`; development targets the latest Chrome, Firefox, and Safari releases (`login/package.json:17-31`).
- **Environment Variables**: CRA recognizes `.env` files prefixed with `REACT_APP_`; none are currently defined, so all configuration is static.
- **Static Assets**: Large JPEG resources under `src/Components/Assets` inflate bundle size; consider optimizing or lazy-loading when preparing for production.

#### Testing
**Framework**: React Testing Library with Jest DOM matchers delivered via `react-scripts test`.  
**Test Location**: `login/src/App.test.js` houses the default CRA smoke test.  
**Naming Convention**: `*.test.js` within `src/` is auto-discovered by Jest through CRA defaults.  
**Configuration**: `login/src/setupTests.js` loads `@testing-library/jest-dom`; further configuration can be added by editing this file or leveraging Jest config after ejecting.  
**Run Command**:
```bash
cd login
npm test
```
(Jest runs in interactive watch mode.)
