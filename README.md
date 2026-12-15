Hospital Web
Full-stack hospital management and patient–doctor connection platform
The problem
Patients often struggle to navigate fragmented hospital systems—waiting in long queues just to check doctor availability, book consultations, locate diagnostic tests, or order prescribed medicines. Meanwhile, doctors and hospital administrators lack a unified, real-time workspace to manage schedules, track appointments, and coordinate care across departments.

Disjointed manual records and slow communication create bottlenecks for both patients seeking timely treatment and healthcare staff trying to deliver it.

Hospital Web changes that.

Our solution
Hospital Web brings patients, doctors, and hospital administrators into one connected platform. Patients can discover specialists, book appointments, access diagnostic services, and manage pharmacy needs from anywhere, while doctors and admins manage schedules, consultations, and hospital workflows seamlessly.

The platform is designed to:

Connect patients directly with doctors based on their medical requirements and availability.

Streamline access to doctor consultations, diagnostic services, and pharmacy workflows.

Provide dedicated, role-protected dashboards for patients, doctors, and administrators.

Secure user accounts with OTP verification, authentication, and password recovery.

Architecture
text
                    ┌─────────────────────┐
                    │   Patient / Doctor  │
                    │       / Admin       │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │  Hospital Web       │
                    │  Frontend           │
                    │  React + Vite       │
                    └──────────┬──────────┘
                               │
                 ┌─────────────┴─────────────┐
                 │      HTTPS requests       │
                 │    & validated response   │
                 └─────────────┬─────────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   Node.js +         │
                    │   Express Backend   │
                    └──────────┬──────────┘
                               │
        ┌──────────────┬───────┴────────┬──────────────┐
        │              │                │              │
        ▼              ▼                ▼              ▼
┌───────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ Auth & OTP    │ │ Read / write │ │ Store &      │ │ Admin route  │
│ verification  │ │ user profiles│ │ retrieve     │ │ protection   │
│               │ │ & schedules  │ │ service data │ │              │
└───────┬───────┘ └──────┬───────┘ └──────┬───────┘ └──────┬───────┘
        │                │                │                │
        ▼                ▼                ▼                ▼
┌───────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ OTP & Auth    │ │   Database   │ │  Hospital    │ │   Admin      │
│ Service       │ │              │ │  Service     │ │   Config     │
│               │ │              │ │  Records     │ │              │
└───────────────┘ └──────────────┘ └──────────────┘ └──────────────┘
Main components
Component	Responsibility
Frontend (React + Vite)	Landing page, role-based login/registration, and dedicated Patient, Doctor, and Admin dashboards
Express Backend (Node.js)	Secure REST API endpoints, authentication middleware, OTP generation, and business logic
Database	Store user profiles, roles, doctor schedules, appointments, and hospital service records
OTP & Auth Service	Account verification, secure sign-in, password reset flows, and admin route protection
The browser communicates strictly with our Express backend APIs for authentication, OTP verification, and hospital service operations.

Current codebase structure
Frontend (src/)
pages/LandingPage.jsx — public landing page introducing hospital services and care portals.

pages/LoginPage.jsx, RegisterPage.jsx, ForgotPasswordPage.jsx — patient and doctor authentication and account recovery flows.

pages/patient/PatientDashboard.jsx — central patient portal for managing appointments and healthcare services.

pages/patient/DoctorServices.jsx — specialist discovery and doctor consultation booking.

pages/patient/DiagnosticsServices.jsx — diagnostic test browsing and scheduling.

pages/patient/PharmacyServices.jsx — pharmacy and medicine service portal.

pages/doctor/DoctorDashboard.jsx — workspace for doctors to view and manage patient consultations.

pages/admin/AdminLoginPage.jsx & AdminDashboard.jsx — administrative portal for hospital operations and user oversight.

components/AdminRoute.jsx — protected route wrapper restricting access to authorized administrators.

Backend (backend/)
server.js — Express server entry point and middleware configuration.

src/config/db.js & adminConfig.js — database connection and administrative setup.

src/routes/userRoutes.js, adminAuthRoutes.js, otpRoutes.js — REST API endpoints for users, admins, and OTP verification.

src/services/otpService.js — OTP generation and validation logic.

Core workflow
The platform demonstrates an end-to-end hospital management flow:

A user registers or signs in as a Patient, Doctor, or Admin with OTP/credential verification.

Patients explore doctor, diagnostic, and pharmacy services and submit appointment requests.

The Express backend validates requests, updates records in the database, and routes data to the appropriate portal.

Doctors review and manage upcoming patient appointments through their dashboard.

Administrators oversee system activity, users, and hospital services via protected admin routes.

MVP scope
The first working MVP should demonstrate one complete flow:

A user registers or signs in as a Patient, Doctor, or Admin with OTP/credential verification.

A patient browses doctor, diagnostic, or pharmacy services and submits an appointment or service request.

The frontend sends the request to the Express backend.

The backend validates the input, updates the database, and returns a validated response.

The patient sees confirmation in their dashboard, and the doctor or admin sees the request in their respective portal.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
