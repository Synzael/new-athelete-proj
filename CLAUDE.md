# Project Overview

<system_context>
This project is a [brief, 1-2 sentence description of your app, e.g., a real-time collaborative whiteboard application]. Its primary purpose is to [explain the core function or value proposition, e.g., allow remote teams to brainstorm visually].

The application is built using a [e.g., Next.js, React Native, iOS Swift] frontend and a [e.g., Node.js, Python Flask] backend, connecting to a [e.g., PostgreSQL, MongoDB] database. It incorporates machine learning models for [e.g., content filtering, diagram recognition].
</system_context>

# Critical Notes & Guardrails

<critical_notes>
*   **NEVER modify the core ML model training pipelines (`/src/model/train.py`, `/src/model/eval.py`) without explicit user permission and a detailed plan review.** These are highly sensitive.
*   **ALWAYS use the established testing suite (`/tests`) to verify changes.** Run unit and integration tests before considering a task complete.
*   **AVOID negative constraints alone.** Instead of "Never use X", say "Use Y instead of X for all networking operations".
*   **DO NOT make assumptions about external APIs.** If the documentation is not present in the context, request clarification or the necessary file paths.
</critical_notes>

# Paved Path & Workflow

<paved_path>
*   **Feature Development:** For new features, always start in Plan Mode (`Shift+Tab` twice in Cursor/Claude Code) to create a comprehensive plan before writing code.
*   **Tech Stack:** We use `bun` for package management and script execution, not `npm` or `yarn`.
*   **Code Style:** Adhere strictly to the project's Prettier and ESLint configurations.
*   **Verification Loops:** Utilize the provided testing and staging tools to check your work.
    *   To run all tests: `bun test`
    *   To start the local development server: `bun run dev`
</paved_path>

# File Map & Architecture

<file_map>
*   `/src/`: Main source code directory.
*   `/src/components/`: Reusable UI components for the [e.g., React, Vue] frontend.
*   `/src/utils/`: Shared utility functions.
*   `/src/model/`: Contains pre-trained models, inference logic, and ML-specific code.
*   `/src/api/`: Backend API endpoints and business logic.
*   `/tests/`: All testing files (unit, integration).
*   `/docs/`: Project documentation and supplementary `CLAUDE.md` files for specific features.

For advanced troubleshooting or specific feature details, refer to the relevant documentation in `/docs/` (e.g., `docs/api_auth.md`).
</file_map>

# Common Tasks & Examples

<common_tasks>
*   **Task:** Add a new API endpoint.
    *   **Workflow:**
        1. Plan the endpoint details (route, inputs, outputs).
        2. Implement the handler in `/src/api/`.
        3. Add unit tests in `/tests/api/`.
        4. Run `bun test` to verify.
*   **Task:** Update a UI component.
    *   **Workflow:**
        1. Locate the component in `/src/components/`.
        2. Make changes and visually verify with the local dev server (`bun run dev`).
        3. Ensure no existing tests break.
</common_tasks>
