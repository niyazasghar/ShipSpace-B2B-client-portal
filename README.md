# ClientSpace B2B Client Portal

**Client workspaces, deliverables, invoices, and communication in one secure portal.**

**Portfolio Status:** DevShuttle Lab Build

## Description

Service businesses often manage client communication, deliverables, files, invoices, approvals, and requests across email, WhatsApp, shared folders, and spreadsheets. This creates missed updates, unclear ownership, slow approvals, scattered files, and poor client visibility.

ClientSpace is a B2B client portal SaaS platform for agencies, consultants, software studios, legal teams, finance firms, and service businesses. It centralizes client operations into secure workspaces where businesses can manage projects, deliverables, files, invoices, requests, approvals, and activity history from one dashboard.

## Features

- **Client Workspaces:** Dedicated environments for each client to see their ongoing work.
- **Project Tracking:** Keep clients informed on project progress and statuses.
- **Deliverable Management:** Upload files securely, send them for review, and lock final source files until invoices are paid.
- **Invoice Visibility:** Easily share and track invoice statuses.
- **Approval Workflows:** Standardize how clients approve designs, content, or deliverables.
- **Client Requests:** Centralize bug reports, content changes, or feature requests into actionable tickets.
- **Role-Based Access:** Distinct views for Agency Admins, Project Managers, Team Members, and Clients.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Database/CMS:** Payload CMS v3 (MongoDB)
- **API:** tRPC & React Query
- **Styling:** Tailwind CSS v4 & Radix UI Primitives
- **Authentication:** Payload CMS Auth & Session Management

## Local Setup

1. **Clone the repository:**
   ```bash
   git clone <repo-url>
   cd shipSpace-B2B-Client-Portal-SAAS
   ```

2. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Configure Environment Variables:**
   Create a `.env` file based on `.env.example` and add your database and Stripe credentials.
   ```
   DATABASE_URI=mongodb+srv://...
   PAYLOAD_SECRET=your_secret
   ```

4. **Seed the database & Generate types:**
   ```bash
   npm run generate:types
   npm run db:reset
   ```

5. **Start Development Server:**
   ```bash
   npm run dev
   ```

## Demo Credentials

- **Super Admin:** `admin@demo.com` / `demo`
- **Client User:** `client@demo.com` / `demo`

## Deployment

This project is configured for deployment on Vercel with MongoDB Atlas.
Ensure `DATABASE_URI`, `PAYLOAD_SECRET`, and optionally `BLOB_READ_WRITE_TOKEN` are set in your deployment environment.

## Screenshots
*(Add high-quality screenshots here for the portfolio)*
- Landing page hero
- Admin dashboard overview
- Client workspace page
- Project/deliverables page
- Invoice management page
- Client-facing portal view

---
*ClientSpace is a DevShuttle Lab Build created to demonstrate B2B client portal development, SaaS dashboards, role-based workflows, and service-business operations software.*
