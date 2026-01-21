# ContractFlow — Contract Management Platform

A frontend-only Contract Management Platform built as part of the assessment task. The goal of this project is to demonstrate product thinking, UI/UX design, clean architecture, and state-driven workflows without relying on a backend.

This application allows users to design reusable contract blueprints, generate contracts from them, track contract lifecycle stages, and export finalized contracts as PDFs.

---

## 🔹 Live Demo

(After deployment)

```
https://contract-management.vercel.app
```

---

## 🔹 Tech Stack

This project uses a modern, lightweight frontend stack:

* **React (Vite)** – Fast development and optimized builds
* **TypeScript** – Type safety and better maintainability
* **Tailwind CSS** – Utility-first styling for rapid UI development
* **React Router** – Client-side routing
* **jsPDF** – PDF generation
* **LocalStorage** – Mock persistence layer (no backend)

### Why this stack?

* React + Vite provides a fast developer experience and simple deployment.
* TypeScript enforces safer contracts between components and models.
* Tailwind allows building a clean, consistent UI without external assets.
* jsPDF enables document export without backend dependencies.

---

## 🔹 Features Implemented

### 1. Blueprint Creation

A **Blueprint** represents a reusable contract template.

* Create blueprints with configurable fields
* Supported field types:

  * Text
  * Date
  * Signature
  * Checkbox (Terms & Conditions)
* Drag-and-drop style field positioning
* Field metadata stored:

  * Type
  * Label
  * Position
* Blueprints are stored in LocalStorage

---

### 2. Contract Creation from Blueprint

* Select an existing blueprint
* Generate a new contract from it
* Contract automatically inherits all fields
* Users can fill values for:

  * Name
  * Date
  * Signature
  * Terms & Conditions
* Terms & Conditions must be accepted before saving

---

### 3. Contract Lifecycle

Each contract follows a controlled lifecycle:

```
Created → Approved → Sent → Signed → Locked

Revoked (can occur after Created or Sent)
```

Rules enforced:

* No skipping lifecycle steps
* Only valid next states are allowed
* Locked contracts cannot be edited
* Revoked contracts cannot proceed further
* UI clearly shows current status and available actions

---

### 4. Contract Listing Dashboard

* Displays all contracts in a table
* Filterable by:

  * All
  * Active
  * Signed
* Shows:

  * Contract Name
  * Blueprint Name
  * Status
  * Created Date
  * Available Actions
* Includes:

  * Status timeline indicator
  * PDF export button

---

### 5. PDF Export

* Generates a professional-looking contract PDF
* Includes:

  * Platform branding
  * Contract metadata
  * Structured field table
  * Status badge
  * Signature section
  * Footer and watermark

---

## 🔹 Project Structure

```
src/
├── components/
│   ├── AppLayout.tsx
│   ├── BlueprintCanvas.tsx
│   ├── StatusTimeline.tsx
│
├── models/
│   ├── Contract.ts
│   ├── Field.ts
│
├── pages/
│   ├── Dashboard.tsx
│   ├── BlueprintBuilder.tsx
│   ├── ContractCreator.tsx
│
├── utils/
│   ├── lifecycle.ts
│   ├── pdf.ts
│
├── App.tsx
├── main.tsx
├── index.css
```

---

## 🔹 Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/contract-management.git
cd contract-management
```

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Run the Development Server

```bash
npm run dev
```

The app will be available at:

```
http://localhost:5173
```

---

### 4. Build for Production

```bash
npm run build
```

---

## 🔹 How to Use

### Step 1 — Create a Blueprint

1. Go to **Blueprints**
2. Enter a blueprint name
3. Add fields (Text, Date, Signature, Checkbox)
4. Arrange fields on the canvas
5. Click **Save Blueprint**

---

### Step 2 — Create a Contract

1. Go to **Dashboard**
2. Click on a blueprint card
3. Fill in contract details
4. Accept Terms & Conditions
5. Click **Save Contract**

---

### Step 3 — Manage Lifecycle

1. View contract list
2. Use action buttons to move through lifecycle
3. Export contract as PDF
4. Observe state restrictions (Locked / Revoked)

---

## 🔹 Architecture & Design Decisions

### 1. State Management

* React local state (`useState`) for UI control
* LocalStorage used for persistence
* Centralized lifecycle rules in `lifecycle.ts`

---

### 2. UI/UX

* Clean SaaS-style dashboard layout
* Card-based sections
* Soft gradients and color hierarchy
* Clear visual flow
* Status indicators and timelines

---

### 3. Routing

* React Router
* Routes:

  * `/` → Dashboard
  * `/blueprints` → Blueprint Builder
  * `/contract/:id` → Contract Creator

---

### 4. Component Design

* Reusable layout wrapper (`AppLayout`)
* Separate components for canvas and status
* Model-driven rendering

---

## 🔹 Assumptions

* Backend is not required
* Data persistence via LocalStorage is sufficient
* Single-user environment
* PDF generation does not require legal compliance
* Field labels are auto-generated for professional UX

---

## 🔹 Limitations

* No backend or authentication
* No multi-page contract layout
* No real digital signature capture
* No server-side validation
* Data loss possible if LocalStorage is cleared

---

## 🔹 Author

Priti Vishwakarma
---

This project was built as part of a frontend engineering assessment to demonstrate real-world product thinking, UI design, and clean frontend architecture.
