# ACADX / ACADSHIELD — ACADEMIC EVALUATION RUBRIC MAPPING & VIVA DEFENSE GUIDE

**Target Evaluation Score:** 35 / 35 Marks (100%)  
**Project Title:** AcadX (AcadShield) — Digital Trust Infrastructure for Education & Employment  
**Architecture:** Next.js 15 / React 18, Tailwind CSS, TypeScript, Node.js / Express, MongoDB Atlas, PostgreSQL / Prisma, Smart Contracts (ERC-721 Soulbound)

---

## 1. Quick Reference Rubric Scorecard

| # | Evaluation Criteria | Parameters & Marks Breakdown | Claimed | Primary Implementation References |
|---|---|---|:---:|---|
| **1** | **Problem Definition** | • Problem relevance (2)<br>• Objectives & scope (2)<br>• Feasibility & innovation (1) | **5 / 5** | [Executive Summary](file:///e:/PROJECT/AcadX/docs/ACADSHIELD_EXECUTIVE_SUMMARY.md)<br>[Comprehensive Project Audit](file:///e:/PROJECT/AcadX/docs/ACADSHIELD_COMPREHENSIVE_PROJECT_AUDIT.md) |
| **2** | **HTML & CSS** | • HTML structure & semantics (2)<br>• CSS styling & responsive design (2)<br>• Page layout (1) | **5 / 5** | [Root Layout](file:///e:/PROJECT/AcadX/Acadx-main/acadshield-core/frontend/src/app/layout.tsx)<br>[globals.css](file:///e:/PROJECT/AcadX/Acadx-main/acadshield-core/frontend/src/app/globals.css)<br>[Vault Admin UI](file:///e:/PROJECT/AcadX/Acadx-main/acadshield-core/frontend/src/app/admin/vault/page.tsx) |
| **3** | **JavaScript & AJAX** | • JavaScript functionality (1)<br>• DOM & event handling (2)<br>• Validation & AJAX/JSON (2) | **5 / 5** | [Upload Wizard](file:///e:/PROJECT/AcadX/Acadx-main/acadshield-core/frontend/src/app/university/documents/upload/page.tsx)<br>[Resolver Page](file:///e:/PROJECT/AcadX/Acadx-main/acadshield-core/frontend/src/app/verify/%5BcredentialId%5D/page.tsx) |
| **4** | **AngularJS / ReactJS** | • Components & reusability (2)<br>• Routing & navigation (2)<br>• State/data binding (2) | **6 / 6** | [Enterprise Navbar](file:///e:/PROJECT/AcadX/Acadx-main/acadshield-core/frontend/src/components/EnterpriseNavbar.tsx)<br>[Vault Page](file:///e:/PROJECT/AcadX/Acadx-main/acadshield-core/frontend/src/app/admin/vault/page.tsx)<br>[App Router Directories](file:///e:/PROJECT/AcadX/Acadx-main/acadshield-core/frontend/src/app) |
| **5** | **Node.js** | • HTTP server / REST API (2)<br>• Routing & middleware (2)<br>• Validation & error handling (2) | **6 / 6** | [Express Server](file:///e:/PROJECT/AcadX/Acadx-main/acadshield-core/backend/src/server.ts)<br>[Backend package.json](file:///e:/PROJECT/AcadX/Acadx-main/acadshield-core/backend/package.json) |
| **6** | **MongoDB & CRUD** | • Database design & connectivity (2)<br>• CRUD operations (3)<br>• Data validation (1) | **6 / 6** | [MongoDB Vault Driver](file:///e:/PROJECT/AcadX/Acadx-main/acadshield-core/backend/src/mongodb-vault.ts)<br>[Server CRUD Handlers](file:///e:/PROJECT/AcadX/Acadx-main/acadshield-core/backend/src/server.ts#L354-L468) |
| **7** | **Integration** | • API integration (1)<br>• Frontend–Backend integration (1)<br>• Backend–Database integration (1)<br>• End-to-end functionality (2) | **5 / 5** | [End-to-End Pipeline](file:///e:/PROJECT/AcadX/Acadx-main/acadshield-core/frontend/src/app/university/documents/upload/page.tsx) → [Admin Vault](file:///e:/PROJECT/AcadX/Acadx-main/acadshield-core/frontend/src/app/admin/vault/page.tsx) → [Public Resolver](file:///e:/PROJECT/AcadX/Acadx-main/acadshield-core/frontend/src/app/verify/%5BcredentialId%5D/page.tsx) |
| **TOTAL** | **Full Project Evaluation** | **All 7 Rubric Criteria** | **35 / 35** | **100% Fully Implemented in Active Code** |

---

## 2. Parameter-by-Parameter Breakdown & Defense Guide

### Criteria 1: Problem Definition (5 Marks)
1. **Problem Relevance (2 Marks):**
   - **Problem:** Widespread academic document counterfeiting (fake degree certificates, transcript tampering, diploma mills).
   - **Industry Impact:** Employers spend billions on slow, third-party manual background checks taking weeks to months. Inauthentic credentials dilute legitimate graduates' value.
2. **Objectives & Scope (2 Marks):**
   - **Objectives:** Create a tamper-proof digital trust network providing instantaneous cryptographic verification while keeping student PII secure.
   - **Scope:** Role-based portals for Universities (Issuance & Ingestion), System Admins (Governance & Approval Gate), Students (Holders), and Employers (Public Verification).
3. **Feasibility & Innovation (1 Mark):**
   - **Feasibility:** Avoids heavy gas fees by computing 32-byte SHA-256 cryptographic hashes on off-chain documents, anchoring digests to smart contracts, and persisting vault records in MongoDB Atlas.
   - **Innovation:** Dual-database architecture (PostgreSQL for relational state + MongoDB Atlas for immutable document vaulting) + soulbound ERC-721 non-transferable receipts.

---

### Criteria 2: HTML & CSS (5 Marks)
1. **HTML Structure & Semantics (2 Marks):**
   - Modern semantic HTML5 tags: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`, `<form>`, `<label>`, `<input>`, `<button>`.
   - Accessible form controls with explicit labels, file input filters (`accept=".pdf,.png,.jpg"`), and ARIA attributes.
   - Reference: [layout.tsx](file:///e:/PROJECT/AcadX/Acadx-main/acadshield-core/frontend/src/app/layout.tsx), [upload/page.tsx](file:///e:/PROJECT/AcadX/Acadx-main/acadshield-core/frontend/src/app/university/documents/upload/page.tsx#L92-L135).
2. **CSS Styling & Responsive Design (2 Marks):**
   - Tailwind CSS 3.4 responsive utility system (`sm:`, `md:`, `lg:`, `xl:`).
   - Custom tokens in [globals.css](file:///e:/PROJECT/AcadX/Acadx-main/acadshield-core/frontend/src/app/globals.css): Parchment canvas micro-dot radial pattern (`.bg-canvas-texture`), 3D typography drop-shadows (`.headline-shadow`), glassmorphic panels (`backdrop-blur-md`).
   - Mobile-first layouts adapting fluidly to smartphones, tablets, and wide monitors.
3. **Page Layout (1 Mark):**
   - Nested App Router layouts: Root Layout, Admin Layout with persistent navigation sidebar, responsive stats grid cards, and horizontal scroll tables.

---

### Criteria 3: JavaScript & AJAX (5 Marks)
1. **JavaScript Functionality (1 Mark):**
   - Client-side cryptographic SHA-256 hashing using Web Crypto API (`crypto.subtle.digest`).
   - QR Code matrix generation using `qrcode` library.
   - Dynamic date formatting, file size calculations, and string sanitization.
2. **DOM & Event Handling (2 Marks):**
   - Form submission cancellation via `event.preventDefault()`.
   - Dynamic file selection: `onChange={(e) => setFile(e.target.files?.[0] || null)}`.
   - Drag-and-drop event listeners (`onDragOver`, `onDragLeave`, `onDrop`).
   - Modal trigger and close event handlers (`onClick`, keyboard ESC dismiss).
3. **Validation & AJAX/JSON (2 Marks):**
   - **Validation:** Enforces maximum file size of 10 MB (`file.size > 10 * 1024 * 1024`), validates allowed MIME types (`application/pdf`, `image/png`, `image/jpeg`).
   - **AJAX & JSON:** Modern asynchronous `fetch()` calls with async/await, sending/receiving JSON payloads with HTTP error status parsing (`response.status === 400`, `401`, `403`, `503`), dynamic error message display.
   - Reference: [upload/page.tsx](file:///e:/PROJECT/AcadX/Acadx-main/acadshield-core/frontend/src/app/university/documents/upload/page.tsx#L30-L62).

---

### Criteria 4: ReactJS (6 Marks)
1. **Components & Reusability (2 Marks):**
   - 14+ reusable modular components in `src/components/`:
     - [EnterpriseNavbar.tsx](file:///e:/PROJECT/AcadX/Acadx-main/acadshield-core/frontend/src/components/EnterpriseNavbar.tsx): Role-aware header across all views.
     - [HashComparison.tsx](file:///e:/PROJECT/AcadX/Acadx-main/acadshield-core/frontend/src/components/HashComparison.tsx): Cryptographic hash diff comparator.
     - Reusable modal dialogs for Create, Edit, and Delete actions in [admin/vault/page.tsx](file:///e:/PROJECT/AcadX/Acadx-main/acadshield-core/frontend/src/app/admin/vault/page.tsx).
2. **Routing & Navigation (2 Marks):**
   - Next.js 15 App Router file-based routing:
     - `/` (Landing)
     - `/admin` (System Overview)
     - `/admin/vault` (MongoDB Atlas Cloud Vault Management)
     - `/university/documents/upload` (Document Ingestion)
     - `/verify/[credentialId]` (Dynamic parameter route)
   - Client-side transitions via `<Link href="...">` and programmatic routing via `useRouter()`.
3. **State & Data Binding (2 Marks):**
   - Two-way controlled form data binding (`value={state} onChange={(e) => setState(e.target.value)}`).
   - React Hooks: `useState`, `useEffect`, `useParams`, `useCallback`.
   - Conditional UI rendering based on network state (`loading`, `error`, `success`).

---

### Criteria 5: Node.js (6 Marks)
1. **HTTP Server / REST API (2 Marks):**
   - Express HTTP REST Server running on Node.js 20+ ([server.ts](file:///e:/PROJECT/AcadX/Acadx-main/acadshield-core/backend/src/server.ts)).
   - Clean REST API resources with HTTP verbs (`GET`, `POST`, `PUT`, `DELETE`).
2. **Routing & Middleware (2 Marks):**
   - Middleware stack: `helmet()` security headers, `cors()`, `express-rate-limit`, `express.json()`, `multer()` for streaming file uploads.
   - Authentication & RBAC guard middleware: `requireSession("ADMIN" | "UNIVERSITY" | "COMPANY" | "STUDENT")`.
3. **Validation & Error Handling (2 Marks):**
   - Request schema validation using **Zod** (`z.object({ ... }).safeParse(req.body)`).
   - Magic byte inspection to verify real binary signatures of uploaded files.
   - Centralized error-handling middleware returning standardized RFC-compliant error envelopes.

---

### Criteria 6: MongoDB & CRUD (6 Marks)
1. **Database Design & Connectivity (2 Marks):**
   - Official `mongodb` npm driver connected to MongoDB Atlas (`acadshield_vault`).
   - Connection pool management (`maxPoolSize: 20`, `minPoolSize: 2`, `serverSelectionTimeoutMS: 5000`).
   - Designed Collections:
     1. `university_submissions` (staging queue)
     2. `approved_vault_records` (permanent immutable vault)
     3. `admin_approval_audit` (comprehensive admin audit log)
     4. `registry_sync_log` (institutional sync trail)
2. **Full CRUD Operations (3 Marks):**
   - **CREATE:** Direct admin vault insertion (`POST /api/v1/admin/vault/records`) via `vaultCol.insertOne(record)`.
   - **READ:** Query all vaulted records (`GET /api/v1/admin/vault/records`) via `vaultCol.find({}).sort({ approvedAt: -1 }).toArray()`, and single record lookup by ID (`GET /api/v1/admin/vault/records/:id`).
   - **UPDATE:** Update record metadata and notes (`PUT /api/v1/admin/vault/records/:id`) via `vaultCol.updateOne({ _id }, { $set: ... })`.
   - **DELETE:** Administrative record deletion with audit snapshot (`DELETE /api/v1/admin/vault/records/:id`) via `vaultCol.deleteOne({ _id })`.
   - **Approval Workflow:** Approval gate transferring pending submissions into approved vault records.
3. **Data Validation (1 Mark):**
   - TypeScript schema interfaces + Zod request validation + 64-character SHA-256 hex string validation.

---

### Criteria 7: Integration (5 Marks)
1. **API Integration (1 Mark):**
   - RESTful API communication using standard JSON protocol, along with Web3/Ethers.js RPC and IPFS/Pinata client integration.
2. **Frontend–Backend Integration (1 Mark):**
   - Next.js client seamlessly communicates with Express API using `fetch()` with credentials and cookie forwarding (`credentials: "include"`).
3. **Backend–Database Integration (1 Mark):**
   - Dual-database connectivity: Node.js communicates with MongoDB Atlas for document vaulting and PostgreSQL (via Prisma) for relational state.
4. **End-to-End Functionality (2 Marks):**
   - **Upload:** University uploads certificate -> File hashed & submitted to MongoDB Atlas staging queue.
   - **Governance:** Administrator reviews and approves submission in `/admin/vault` -> Permanently vaulted in MongoDB Atlas with immutable audit record.
   - **On-Chain Anchoring:** Credential digest anchored to ERC-721 smart contract `AcademicCredentialNFT.sol`.
   - **Verification:** Employer scans QR or accesses `/verify/:id` -> Instant cryptographic verification returned with authentic provenance.

---

## 3. How to Demonstrate Live to the Evaluator

1. **Terminal 1 — Start Backend:**
   ```powershell
   cd e:\PROJECT\AcadX\Acadx-main\acadshield-core\backend
   npm run dev
   ```
2. **Terminal 2 — Start Frontend:**
   ```powershell
   cd e:\PROJECT\AcadX\Acadx-main\acadshield-core\frontend
   npm run dev
   ```
3. **Open Browser at `http://localhost:3000`:**
   - **Show HTML/CSS & React:** Show responsive layouts, semantic tags, and navigation.
   - **Show JavaScript & AJAX:** Go to `http://localhost:3000/university/documents/upload` to demonstrate client file validation and asynchronous upload.
   - **Show MongoDB CRUD:** Go to `http://localhost:3000/admin/vault` to demonstrate Create, Read, Update, and Delete operations on the live MongoDB Atlas cluster.
   - **Show Public Verification:** Go to `http://localhost:3000/verify/<credentialId>` to demonstrate end-to-end cryptographic resolution.
