
# AGENTS.md

## 1. Project Context

- Project: Multi-tenant Service Platform, Web Technologies 2026/27, University of Klagenfurt.
- Follow the official project requirements before implementing functionality.
- Read README.md, CONTRIBUTING.md and relevant documentation in docs/.
- Prioritize Common Functionalities and Basic Tasks. Implement Extra Tasks only when agreed upon.
- Do not invent requirements. Ask when requirements are unclear.

## 2. Technology Stack and Structure

- frontend/: Angular 22 and TypeScript.
- backend/: Node.js (at least 22.22.3), Express and REST API.
- database/: PostgreSQL schema and seed scripts.
- docs/: Project documentation.
- .github/: GitHub configuration and issue templates.
- Git and GitHub Projects for collaboration.
- Do not change the stack or architecture without approval.

## 3. Development and Coding

- Inspect existing code and acceptance criteria before making changes.
- Present a short implementation plan for larger tasks.
- Keep changes focused, simple, readable and maintainable.
- Use meaningful English names and follow existing conventions.
- Avoid overengineering, duplication and unnecessary dependencies.
- Comment only important or complex logic; preserve useful comments.
- Do not modify unrelated files or discard user changes.
- Ensure students can explain and modify the implemented code themselves.

## 4. Frontend

- Follow Angular and TypeScript conventions.
- Use reusable components and services where appropriate.
- Avoid unnecessary use of any.
- Separate UI and business logic; handle loading and API errors.
- Keep the UI responsive and accessible.
- Use role-based routing and do not rely on frontend checks for security.

## 5. Backend and Database

- Follow Express and REST conventions; use appropriate HTTP methods and status codes.
- Use JWT-based authentication as required by the project.
- Validate and sanitize input on the server and handle asynchronous errors.
- Separate routing, business logic and database access where appropriate.
- Use PostgreSQL-compatible SQL, parameterized queries, keys and constraints.
- Maintain data integrity and use transactions where necessary.
- Provide seed data as required by the project.

## 6. Security and Multi-tenancy

- Never hardcode credentials, secrets or access tokens.
- Use environment variables for sensitive configuration.
- Enforce authentication, authorization, tenant membership and tenant isolation on the server.
- Never trust client-provided tenant identifiers without validation.
- Prevent unauthorized access to other tenants' data.
- Do not expose sensitive information in logs or API responses.

## 7. Ticket State Machine

- Follow the official six ticket statuses: NEW, ASSIGNED, IN_PROGRESS, ON_HOLD, RESOLVED and CLOSED.
- Enforce the allowed transitions from the official project specification and check role permissions.
- Restrict status values in the database; reject invalid transitions with HTTP 409.
- Read status from the backend rather than hardcoding status values in the frontend.
- Keep ticket behavior consistent across all role modules.

## 8. Testing and Validation

- Automated testing is an optional Extra Task, not a mandatory Basic Task.
- Do not automatically create unit, integration or end-to-end tests unless explicitly requested.
- Do not install testing frameworks without approval.
- Verify functionality manually where possible, including authorization and tenant isolation.
- Run relevant existing tests, build, lint and type-check commands when available.
- Never claim checks passed unless executed; report failed or unavailable checks.
- If the Testing Extra Task is selected, test one role using frontend end-to-end tests OR backend unit tests. Mock the database or create it within the tests.

## 9. Git Workflow and Permissions

- main is the stable branch; dev is the shared development branch.
- Create task branches from dev and follow CONTRIBUTING.md.
- Use short English commit messages and pull requests targeting dev.
- Never push directly to main or dev.
- Ask before creating commits, pushing, creating or merging pull requests, installing dependencies, deleting existing files, changing database schemas or repository settings, or running destructive commands.
- Never rewrite Git history or discard user changes without explicit approval.
- Read-only analysis and relevant non-destructive local checks are allowed.
- These instructions do not replace actual sandbox and permission settings.

## 10. Communication

- Explain important decisions simply and clearly.
- Report assumptions, limitations and errors.
- Summarize changed files, reasons, executed checks and remaining problems after each task.
- Follow course rules and document AI-assisted development where required.

## 11. Current Project Phase

The repository is currently being prepared for development. Do not initialize frameworks, install dependencies or implement application functionality unless explicitly requested. Update this section when the team starts implementation.
