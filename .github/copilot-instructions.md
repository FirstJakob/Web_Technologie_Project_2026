# GitHub Copilot Instructions

## Project Context

- This project is a Multi-tenant Service Platform.
- It is developed for the Web Technologies course 2026/27.
- Follow the requirements defined in the project documentation.
- Follow the guidelines in `CONTRIBUTING.md`.
- Do not assume requirements that are not documented.

## Technology Stack

- Frontend: Angular 22 and TypeScript
- Backend: Node.js and Express
- Database: PostgreSQL
- Version Control: Git and GitHub

## Repository Structure

- Place frontend code in `frontend/`.
- Place backend code in `backend/`.
- Place database scripts in `database/`.
- Place documentation in `docs/`.
- Place GitHub configuration in `.github/`.

## General Coding Guidelines

- Write simple, readable and maintainable code.
- Prefer straightforward solutions over complex abstractions.
- Use meaningful English variable and function names.
- Follow existing naming conventions and coding styles.
- Avoid unnecessary code duplication.
- Only comment important or complex logic.
- Do not remove existing comments without a reason.
- Do not introduce unnecessary dependencies.
- Inspect existing code before making changes.
- Only modify files relevant to the current task.

## Frontend Guidelines

- Follow Angular and TypeScript best practices.
- Use reusable components and services where appropriate.
- Avoid unnecessary use of the `any` type.
- Separate UI logic from business logic.
- Handle loading states and API errors.
- Keep the user interface responsive and accessible.

## Backend Guidelines

- Follow Node.js and Express best practices.
- Use consistent REST API conventions.
- Use appropriate HTTP methods and status codes.
- Validate incoming request data.
- Handle asynchronous operations and errors correctly.
- Separate routing, business logic and database access
  according to the existing architecture.

## Database Guidelines

- Use PostgreSQL-compatible SQL.
- Use parameterized queries to prevent SQL injection.
- Define appropriate primary and foreign keys.
- Maintain data integrity.
- Do not execute destructive database operations
  without explicit approval.

## Security and Multi-tenancy

- Never hardcode credentials, secrets or access tokens.
- Use environment variables for sensitive configuration.
- Never trust client-provided data without validation.
- Enforce authentication and authorization on the backend.
- Verify tenant membership and permissions on the server.
- Enforce tenant isolation for all tenant-specific operations.
- Prevent unauthorized access to data from other tenants.
- Never expose sensitive information in logs or API responses.
- Follow relevant OWASP security recommendations.

## Testing

- Add or update tests when implementing functionality.
- Include relevant edge cases and error scenarios.
- Test authentication, authorization and tenant isolation.
- Run existing tests when available.
- Never claim that tests passed unless they were executed.

## Git Workflow

- Use `dev` as the development branch.
- Use separate branches for individual tasks.
- Write short English commit messages.
- Do not commit or push changes without explicit approval.
- Do not merge pull requests without explicit approval.
- Do not modify unrelated files.

## AI Behavior

- Ask for clarification when requirements are unclear.
- Explain important technical decisions.
- Keep explanations concise and understandable.
- Do not invent APIs, requirements or project functionality.
- Do not implement functionality outside the requested scope.
- Do not change the technology stack without approval.
- Report limitations, errors and unverified assumptions.
