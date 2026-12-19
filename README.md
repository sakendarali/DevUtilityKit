# DevUtilityKit

DevUtilityKit is an open-source, privacy-focused developer utility workspace built with React 19, TypeScript, and Tailwind CSS. It runs entirely inside your web browser using local processing and the Web Crypto API, ensuring that sensitive data, tokens, and payloads are never sent to external servers.

---

## Key Features

- **21 Working Utilities**: Real tools spanning data formatting, encoding, cryptography, network inspection, and text transformation.
- **Privacy First**: Zero telemetry, zero tracking cookies, and 100% client-side memory execution.
- **Modern Developer UI**: Dark theme by default, light theme switch, responsive mobile navigation, and global keyboard shortcuts (`Ctrl+K` / `Cmd+K`).
- **Comprehensive Unit Testing**: Automated unit tests using Vitest covering edge cases and error handling.

---

## Included Developer Tools

### 1. Beginner Utilities
- **JSON Formatter**: Format, minify, and validate JSON with syntax error reporting, copy, and download.
- **Base64 Tool**: Bidirectional UTF-8 text and Base64 encoder/decoder with Unicode support.
- **UUID Generator**: Bulk RFC 4122 v4 UUID generator with custom formatting options and validator.
- **Timestamp Converter**: Convert between Unix epoch timestamps and human-readable UTC/local times.
- **URL Encoder / Decoder**: Percent-encode or decode URI strings, with query parameter breakdown.
- **Text Utilities**: Character, word, and line counter with duplicate removal and whitespace normalization.
- **Case Converter**: Convert text to camelCase, PascalCase, snake_case, kebab-case, and more.

### 2. Intermediate Utilities
- **JWT Decoder**: Inspect JSON Web Token headers and payload claims with expiration checks.
- **Hash Generator**: Compute SHA-256, SHA-384, and SHA-512 hashes for text and local files via Web Crypto.
- **Regex Tester**: Live regular expression matching with visual highlighting and capture group inspection.
- **JSON to CSV**: Flatten nested objects and convert JSON data to RFC 4180 CSV with download.
- **URL Parser**: Break down URLs into protocol, host, port, path, query parameters, and hash.
- **HTML Entity Tool**: Encode and decode HTML entities to prevent Cross-Site Scripting (XSS).
- **CSS Formatter**: Beautify and minify CSS stylesheets with size reduction metrics.

### 3. Advanced Utilities
- **REST API Tester**: Execute GET, POST, PUT, PATCH, and DELETE requests with custom headers, query params, response latency timing, and CORS guidance.
- **JSON Diff**: Side-by-side JSON comparison highlighting added, removed, and modified values.
- **HTTP Headers Viewer**: Parse raw HTTP response headers and browse security header reference documentation.
- **WebSocket Tester**: Connect to live WS/WSS endpoints, send payloads, and log bidirectional message streams.
- **Cron Parser**: Parse 5-field cron schedules into natural language descriptions with next execution times.
- **SQL Formatter**: Reformat and beautify SQL queries with keyword capitalization and indentation.
- **Markdown Live Preview**: Real-time markdown editor with sanitized HTML rendering.

---

## Tech Stack

- **Framework**: React 19, Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router
- **Icons**: Lucide React
- **Testing**: Vitest, React Testing Library, JSDOM
- **Security**: Web Crypto API (`crypto.subtle`)

---

## 🛠️ Architecture & Project Structure

DevUtilityKit follows a modular, client-side architecture where UI components, routing, state management, and pure transformation logic are cleanly separated. Each developer utility lives in its own folder under `src/tools/`, while reusable processing helpers reside in `src/utils/` and are unit-tested independently with Vitest.

### High-Level Flow

- **Providers (`src/context/`)**: `App.tsx` wraps the app in `ThemeProvider`, `FavoritesProvider`, `HistoryProvider`, and `ToastProvider`.
- **Routing & Layout (`src/App.tsx`, `src/components/layout/`)**: React Router renders main views and all 21 tool routes inside a shared `AppLayout` (sidebar, top navbar, and global `Ctrl+K` / `Cmd+K` search modal).
- **Metadata Registry (`src/data/`)**: `categories.ts` and `tools.ts` define categories, icons, descriptions, skill levels, and navigation metadata used across the dashboard, search, and sidebar.
- **Tool Wrapper (`src/pages/ToolWrapperPage.tsx`)**: Wraps each utility with a consistent header, favorite toggle, recently-used tracking, and optional security notices.
- **Pure Utilities (`src/utils/`)**: Framework-agnostic TypeScript modules (including Web Crypto API helpers) that power the tools and enable isolated unit testing.

### Directory Layout

```text
DevUtilityKit/
├── .github/workflows/deploy-gh-pages.yml   # GitHub Pages CI/CD deployment
├── public/                                 # Static public assets
├── src/
│   ├── components/
│   │   ├── common/                         # Reusable UI primitives (Badge, CodeEditor, CopyButton, Icon, ToastContainer, ToolHeader)
│   │   ├── dashboard/                      # Dashboard widgets (StatCard, ToolCard)
│   │   └── layout/                         # App shell (AppLayout, Sidebar, TopNavbar, GlobalSearchModal)
│   ├── context/                            # React Context providers (Theme, Favorites, History, Toast)
│   ├── data/                               # Tool & category registries (categories.ts, tools.ts)
│   ├── pages/                              # Route-level pages (Dashboard, AllTools, Category, Favorites, Recent, Settings, About, ToolWrapper)
│   ├── tools/                              # 21 self-contained tool UI modules (Beginner, Intermediate, Advanced)
│   │   ├── api-tester/
│   │   ├── base64/
│   │   ├── case-converter/
│   │   ├── cron-parser/
│   │   ├── css-formatter/
│   │   ├── hash-generator/
│   │   ├── html-encoder/
│   │   ├── http-headers/
│   │   ├── json-csv/
│   │   ├── json-diff/
│   │   ├── json-formatter/
│   │   ├── jwt-decoder/
│   │   ├── markdown-preview/
│   │   ├── regex-tester/
│   │   ├── sql-formatter/
│   │   ├── text-utils/
│   │   ├── timestamp/
│   │   ├── url-encoder/
│   │   ├── url-parser/
│   │   ├── uuid/
│   │   └── websocket-tester/
│   ├── utils/                              # Pure business logic & Web Crypto helpers (15 modules)
│   ├── types/                              # Shared TypeScript interfaces (tool.ts)
│   ├── test/                               # Vitest unit tests & setup (11 test suites)
│   ├── App.tsx                             # Root providers & React Router configuration
│   ├── main.tsx                            # Application entry point
│   └── index.css                           # Global Tailwind CSS styles
├── index.html                              # HTML entry template
├── netlify.toml                            # Netlify SPA redirect config
├── vercel.json                             # Vercel rewrite config
├── vite.config.ts                          # Vite & Vitest configuration
└── package.json                            # Dependencies & scripts
```

---

## Getting Started

### Prerequisites
- Node.js 18 or higher
- npm 9 or higher

### Installation
```bash
git clone https://github.com/sakendarali/DevUtilityKit.git
cd DevUtilityKit
npm install
```

### Development Server
```bash
npm run dev
```

### Running Tests
```bash
npm test
```

### Production Build
```bash
npm run build
```

---

## Deployment

### Vercel
Deploy using the included `vercel.json` rewrite configuration:
```bash
npx vercel
```

### Netlify
Deploy using the included `netlify.toml` SPA redirect configuration:
```bash
npx netlify deploy --build --prod
```

### GitHub Pages
An automated GitHub Actions workflow is provided in `.github/workflows/deploy-gh-pages.yml`.

---

## Security Model

DevUtilityKit adheres to strict client-side isolation:
1. No external transmission of user inputs, tokens, or hashes.
2. Web Crypto API is used for hardware-accelerated cryptographic routines.
3. No authentication credentials or JWT tokens are persisted in persistent browser storage.
4. All HTML rendering is sanitized to prevent reflected and DOM-based XSS vulnerabilities.

---

## License

DevUtilityKit is released under the MIT License.
