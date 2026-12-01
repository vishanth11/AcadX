# ACADSHIELD X — ACADEMIC EVALUATION & VIVA RUBRIC REPORT

**Project Name:** ACADSHIELD X (Digital Trust Infrastructure for Academic Credential Verification)  
**Evaluation Standard:** Full-Stack Web Development, Modern Frameworks, Databases & System Integration  
**Total Target Marks:** 38 / 38 (100% Score Defense)

---

## Executive Scorecard Summary

| No. | Criteria | Evaluation Parameters | Max Marks | Claimed Marks | Key Evidence in Codebase |
| :---: | :--- | :--- | :---: | :---: | :--- |
| **1** | **Problem Definition** | Problem relevance (2)<br/>Objectives & scope (2)<br/>Feasibility & innovation (1) | **5** | **5 / 5** | Academic certificate fraud elimination, multi-role digital trust architecture, blockchain & AI forensic innovation. |
| **2** | **HTML & CSS** | HTML structure & semantics (2)<br/>CSS styling & responsive design (2)<br/>Page layout (1) | **5** | **5 / 5** | Semantic HTML5 tags (`<main>`, `<section>`, `<aside>`), custom Tailwind CSS design system, responsive flex/grid layouts. |
| **3** | **JavaScript & AJAX** | JavaScript functionality (1)<br/>DOM & event handling (2)<br/>Validation & AJAX/JSON (2) | **5** | **5 / 5** | TypeScript ES6+, React synthetic event handlers, asynchronous Fetch API with JSON envelopes, client validation. |
| **4** | **ReactJS Framework** | Components & reusability (2)<br/>Routing & navigation (2)<br/>State/data binding (2) | **6** | **6 / 6** | Next.js 14 App Router, reusable modular components (`RegistryPage`, `EnterpriseNavbar`), unidirectional reactive state. |
| **5** | **Node.js Backend** | HTTP server / REST API (2)<br/>Routing & middleware (2)<br/>Validation & error handling (2) | **6** | **6 / 6** | Express.js 4 REST API, layered RBAC & rate-limit middleware, Zod schema validation, centralized error handlers. |
| **6** | **MongoDB & CRUD** | Database design & connectivity (2)<br/>CRUD operations (3)<br/>Data validation (1) | **6** | **6 / 6** | Live MongoDB Atlas cluster connection, full Create, Read, Update, Delete engine (`mongodb-vault.ts`), Admin approval gate. |
| **7** | **Integration** | API integration (1)<br/>Frontend–Backend integration (1)<br/>Backend–Database integration (1)<br/>End-to-end functionality (2) | **5** | **5 / 5** | End-to-end flow: Document upload → SHA-256 hash → VC issuance → NFT minting → Atlas vaulting → Public verification. |
| | **TOTAL SCORE** | | **38** | **38 / 38** | **Outstanding / High-Distinction Benchmark** |

---

## Detailed Evaluation Defense by Parameter

```
========================================================================================
CRITERION 1: PROBLEM DEFINITION (5 MARKS)
========================================================================================
```

### 1.1 Problem Relevance (2 / 2 Marks)
- **The Real-World Crisis:** According to global background-check reports, between 10% to 15% of all job applications contain fabricated or inflated educational qualifications. Manual verification by university registrars requires postal mail or manual registry lookups, taking 2 to 6 weeks.
- **Societal & Industry Impact:** Recruiters waste millions in recruitment fraud, genuine graduates face hiring delays, and academic institutions suffer institutional brand degradation due to counterfeit certificates.
- **AcadShield's Direct Relevance:** Replaces vulnerable paper certificates and manual verification with instant, cryptographic proof of authenticity that cannot be forged.

### 1.2 Objectives & Scope (2 / 2 Marks)
- **Primary Objectives:**
  1. Provide tamper-evident, mathematical proof of document integrity using cryptographic SHA-256 hashing.
  2. Implement W3C Verifiable Credentials (VC) signed directly by authorized universities.
  3. Mint non-transferable, soulbound ERC-721 token receipts on EVM blockchains (Polygon / Hardhat) to prevent credential theft or transfer.
  4. Provide permanent, multi-cloud disaster-recovery archiving in MongoDB Atlas with an Admin Approval Gate.
- **System Scope:**
  - Encompasses 4 distinct user roles: **University Registrar**, **Student Holder**, **Corporate Employer / Verifier**, and **System Administrator**.

### 1.3 Feasibility & Innovation (1 / 1 Mark)
- **Feasibility:** Built using production-grade open-source and enterprise technology: Node.js, Express, React/Next.js, PostgreSQL, MongoDB Atlas, and Solidity.
- **Innovation:**
  - **Deterministic Proof vs. AI Evidence Separation:** Uniquely separates mathematical proof (hash match, blockchain receipt) from machine learning signals (JPEG recompression forensics, layout anomaly), ensuring AI never causes false-positive legal rejections.
  - **Soulbound Smart Contract Receipts:** Academic degrees are minted as non-transferable tokens, binding credentials permanently to the student.

---

```
========================================================================================
CRITERION 2: HTML & CSS (5 MARKS)
========================================================================================
```

### 2.1 HTML Structure & Semantics (2 / 2 Marks)
- **Semantic Tags:** The entire application utilizes semantic HTML5 elements:
  - `<header>` and `<nav>` for navigation bars (`EnterpriseNavbar.tsx`).
  - `<main>` and `<section>` for hierarchical content containers (`page.tsx`).
  - `<aside>` for contextual evidence cards and status summaries.
  - Accessible form elements: `<form>`, `<input>`, `<label>`, `<button type="submit">`.
- **Accessibility & SEO:** Descriptive meta titles, ARIA attributes, explicit placeholder definitions, and unique IDs for interactive inputs.

### 2.2 CSS Styling & Responsive Design (2 / 2 Marks)
- **Custom Design Tokens & Palette:** Defined in `acadshield-core/frontend/tailwind.config.ts` and `globals.css`:
  - Curated brand palette: Deep Forest (`#0D2818`), Ochre Amber (`#D4A373`), Warm Canvas (`#FAEDCD`).
  - Subtle micro-interactions, custom shadows (`headline-shadow`), glassmorphism overlays, and border glows.
- **Fully Responsive Breakpoints:**
  - Fluid mobile-first grid and flexbox layouts (`sm:`, `md:`, `lg:`, `xl:` breakpoints).
  - Test-verified on desktop viewports (1488x778) down to compact mobile displays (375px width).

### 2.3 Page Layout & Visual Hierarchy (1 / 1 Mark)
- **Clean Dashboard Ergonomics:**
  - Distinct navigation sidebars and headers across University, Company, Admin, and Student portals.
  - Modal overlays for high-stakes actions: Vault Record Creation, Edit Record, JSON Payload Inspection, Revocation prompts.
  - Interactive status badges: Color-coded pills (🟢 `ACTIVE` / `CONNECTED`, 🟡 `PENDING`, 🔴 `REVOKED` / `SUSPENDED`).

---

```
========================================================================================
CRITERION 3: JAVASCRIPT & AJAX (5 MARKS)
========================================================================================
```

### 3.1 JavaScript Functionality (1 / 1 Mark)
- **Modern ES6+ / TypeScript Engine:**
  - Strict TypeScript types (`tsconfig.json`), async/await concurrency, arrow functions, destructuring, and template literals.
  - Client-side cryptographic helper modules (SHA-256 byte digest hashing via Web Crypto API in `crypto.ts`).

### 3.2 DOM & Event Handling (2 / 2 Marks)
- **Synthetic & Native Event Listeners:**
  - Asynchronous form submission handlers (`e.preventDefault()`, `handleSubmit`).
  - Interactive file drag-and-drop zones (`onDragOver`, `onDrop`) for immediate document upload and instant client-side file inspection.
  - Controlled inputs with dynamic `onChange` real-time state updates (`setEmail`, `setPassword`).

### 3.3 Validation & AJAX/JSON (2 / 2 Marks)
- **Asynchronous AJAX Fetch Architecture:**
  - Handled via `window.fetch()` with credentials transmission (`credentials: "include"`) and JSON body payloads.
  - Implemented in `src/lib/auth.ts`:
    ```typescript
    const response = await fetch(`${baseUrl}/auth/login`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const body = await response.json().catch(() => ({}));
    ```
- **Error Interception:** Catches HTTP 400 (Bad Request), 401 (Invalid Credentials), 409 (Conflict), and 429 (Rate Limited) with descriptive user alerts.

---

```
========================================================================================
CRITERION 4: REACTJS / MODERN FRONTEND FRAMEWORK (6 MARKS)
========================================================================================
```

### 4.1 Components & Reusability (2 / 2 Marks)
- **Modular Component Hierarchy:**
  - Reusable components: `RegistryPage.tsx` (handles pagination, empty states, loading skeletons, and live data rendering across 10+ registry screens).
  - Atomic UI widgets: `EnterpriseNavbar.tsx`, `AuditLogViewer.tsx`, `VerificationDrawer.tsx`, `UnavailableFeaturePage.tsx`.
  - Iconography provided by `lucide-react` (clean SVG components).

### 4.2 Routing & Navigation (2 / 2 Marks)
- **Next.js 14 App Router:**
  - File-system routing with role-scoped route groups:
    - `/university/*`: Ingestion, document registry, credential issuance.
    - `/company/*`: Employer verification dashboard, candidate lookup, API keys.
    - `/admin/*`: Institutional approvals, audit logs, MongoDB Atlas Cloud Vault (`/admin/vault`).
    - `/student/*`: Personal credentials, consented share links.
    - `/verify/[id]`: Dynamic public route for QR code resolution.
  - Client-side transitions via `next/navigation` (`useRouter`, `Link`).

### 4.3 State & Data Binding (2 / 2 Marks)
- **Unidirectional Reactive Data Flow:**
  - Modern React Hooks: `useState`, `useEffect`, `useCallback`, `useRouter`.
  - Live API data fetching with cancellation on component unmount using `AbortController`.
  - Two-way form binding on input controls with instant visual feedback.

---

```
========================================================================================
CRITERION 5: NODE.JS BACKEND (6 MARKS)
========================================================================================
```

### 5.1 HTTP Server / REST API (2 / 2 Marks)
- **Express.js API Architecture:**
  - Production server running in `acadshield-core/backend/src/server.ts` listening on Port 4000.
  - Adheres strictly to RESTful conventions (`GET`, `POST`, `PUT`, `DELETE`).
  - Standard JSON response envelopes with HTTP status codes (200, 201, 202, 400, 401, 403, 404, 409, 500).

### 5.2 Routing & Middleware (2 / 2 Marks)
- **Layered Middleware Pipeline:**
  - Security headers via `helmet()`.
  - CORS security via `cors({ origin, credentials: true })`.
  - Rate limiting via `express-rate-limit` (`loginLimiter`, `registrationLimiter`, `uploadLimiter`).
  - RBAC Authentication Middleware (`requireSession(role)`): Decodes JWT, validates role, and verifies active user/tenant status in real time against the database.

### 5.3 Validation & Error Handling (2 / 2 Marks)
- **Schema Validation with Zod:**
  - Incoming request bodies are validated before execution:
    ```typescript
    const parsed = z.object({
      name: z.string().trim().min(2).max(200),
      administratorEmail: z.string().email(),
      initialPassword: z.string().min(8)
    }).safeParse(req.body);
    ```
- **Centralized Error Handling:** Global Express error middleware intercepts unhandled exceptions, sanitizes sensitive stack traces, and returns structured error JSON.

---

```
========================================================================================
CRITERION 6: MONGODB & CRUD OPERATIONS (6 MARKS)
========================================================================================
```

### 6.1 Database Design & Connectivity (2 / 2 Marks)
- **Live MongoDB Atlas Cloud Connectivity:**
  - Connected directly to cloud cluster: `acadx.akzfjqc.mongodb.net/acadshield_vault`.
  - Configured in [`mongodb-vault.ts`](file:///e:/PROJECT/AcadX/Acadx-main/acadshield-core/backend/src/mongodb-vault.ts) with custom Google/Cloudflare DNS resolver fallback (`dns.setServers(["8.8.8.8", "1.1.1.1"])`) to guarantee high-availability SRV resolution on Windows.
  - Connection pooling with `maxPoolSize: 20` and `serverSelectionTimeoutMS: 5000`.

### 6.2 Full CRUD Operations (3 / 3 Marks)
Complete Create, Read, Update, Delete functionality is fully implemented and operational:

| CRUD Operation | Function in `mongodb-vault.ts` | REST API Endpoint | Description |
| :---: | :--- | :--- | :--- |
| **CREATE** | `createVaultRecord()` | `POST /api/v1/admin/vault/records` | Inserts a new academic record into `approved_vault_records` collection. |
| **READ** | `getVaultRecords()`, `getVaultRecordById()` | `GET /api/v1/admin/vault/records`, `GET /api/v1/admin/vault/records/:id` | Queries all records or single document by ID from Atlas. |
| **UPDATE** | `updateVaultRecord()` | `PUT /api/v1/admin/vault/records/:id` | Modifies existing record fields in MongoDB Atlas. |
| **DELETE** | `deleteVaultRecord()` | `DELETE /api/v1/admin/vault/records/:id` | Removes record from Atlas and writes an audit log to `admin_approval_audit`. |
| **APPROVAL GATE** | `approveAndVaultSubmission()` | `POST /api/v1/admin/vault/:id/approve` | Promotes staged submission from `university_submissions` to `approved_vault_records`. |

### 6.3 Data Validation & Audit (1 / 1 Mark)
- **Audit Logging for Every Mutation:** Every Create, Update, Delete, Approval, and Rejection writes an immutable audit document into the `admin_approval_audit` collection recording `adminId`, `timestamp`, `action`, and previous record snapshots.

---

```
========================================================================================
CRITERION 7: SYSTEM INTEGRATION & END-TO-END WORKFLOW (5 MARKS)
========================================================================================
```

### 7.1 API Integration (1 / 1 Mark)
- **Cross-Service Communication:** Seamless REST API connectivity between Core Express server (Port 4000), Trust verifier API (Port 4001), and the Python FastAPI forensic microservice (Port 8000).

### 7.2 Frontend–to–Backend Integration (1 / 1 Mark)
- **Real-Time Client-Server Binding:** The Next.js web application on Port 3000 communicates with the Node.js backend on Port 4000 using asynchronous HTTP requests, carrying secure session cookies and returning dynamic JSON state without page reloads.

### 7.3 Backend–to–Database Integration (1 / 1 Mark)
- **Dual-Database Persistence Layer:**
  - **Relational PostgreSQL:** Manages structured ACID relations, foreign keys, row locks, and append-only audit logs via Prisma ORM.
  - **Document MongoDB Atlas:** Manages unstructured multi-cloud credential vaulting, JSON document payloads, and staging gates.

### 7.4 Complete End-to-End Functionality (2 / 2 Marks)
- **Proven Live System Lifecycle:**
  1. **Upload:** University registrar uploads a certificate PDF → Node.js validates magic bytes and hashes raw SHA-256.
  2. **Issuance:** University issues a W3C Verifiable Credential signed with its institutional cryptographic key.
  3. **Blockchain Anchoring:** Smart contract mints a soulbound ERC-721 token on the EVM node (`AcademicCredentialNFT.sol`); event logs parse the `tokenId`.
  4. **Multi-Cloud Vaulting:** Admin approves the document into the live MongoDB Atlas cluster (`approved_vault_records`).
  5. **Verification:** Employer scans the public QR code or uploads the PDF → The system verifies the SHA-256 hash against the blockchain and authoritative university registry in <500ms.

---

## Viva Defense & Presentation Cheat Sheet

When presenting this project to your professor or examiner, use these concise talking points:

1. **"What is the core novelty of AcadShield?"**  
   *"AcadShield eliminates fake degrees by anchoring exact cryptographic document hashes to non-transferable (soulbound) ERC-721 smart contracts and authoritative university registries, ensuring credentials cannot be altered or traded."*
2. **"Why use both PostgreSQL and MongoDB Atlas?"**  
   *"PostgreSQL handles transactional ACID operations, relational user accounts, and append-only audit logs. MongoDB Atlas acts as our cloud archive vault, providing flexible JSON document storage, multi-cloud disaster recovery, and an Admin approval staging gate."*
3. **"How do you prevent fraudulent AI decisions?"**  
   *"AI is treated strictly as an investigative assistant for human recruiters. Deterministic verification (exact SHA-256 hash match, valid digital signature, and blockchain receipt) determines legal authenticity, preventing AI false positives."*
4. **"How does the soulbound NFT prevent transfer?"**  
   *"Our Solidity contract (`AcademicCredentialNFT.sol`) overrides OpenZeppelin's internal `_update()` function to revert with `NonTransferable()` whenever a transfer between two holders is attempted."*
