# Contributing Guidelines

## 1. Project Overview

This repository contains the Multi-tenant Service Platform for the Web Technologies course 2026/27 at the University of Klagenfurt. Follow the official project requirements and prioritize Common Functionalities and Basic Tasks. Select Extra Tasks together as a team.

## 2. Technology Stack and Repository Structure

- `frontend/` - Angular 22 and TypeScript.
- `backend/` - Node.js (at least 22.22.3), Express and REST API.
- `database/` - PostgreSQL schema and seed scripts.
- `docs/` - Project documentation.
- `.github/` - GitHub configuration and issue templates.
- Git and GitHub Projects for version control and project management.

## 3. Branch Strategy

- `main` - Stable project version.
- `dev` - Shared development branch.
- `feature/*` - New features.
- `fix/*` - Bug fixes.
- `refactor/*` - Code improvements.
- `docs/*` - Documentation changes.
- `setup/*` - Project configuration.

Create new task branches from dev. Do not push directly to main or dev. Use pull requests. Include the issue number when available, for example `feature/12-user-registration`.

## 4. Issue Management

Use the Feature Request, Bug Report or Technical Task templates. Assign responsible team members, add relevant labels, priorities and estimates, and define acceptance criteria before implementation.

## 5. Development Workflow

1. Select and assign an issue from GitHub Projects.
2. Move it to In progress.
3. Update your local dev branch and create a task branch.
4. Implement and verify your changes.
5. Commit and push your task branch.
6. Create a pull request targeting dev and reference the issue.
7. Move the issue to In review and request a team review.
8. Address feedback and merge after approval.
9. Close the issue and move it to Done when completed.

## 6. Commit Messages

Use short, meaningful English commit messages. Keep commits focused on related changes.

Examples:
- Add user registration
- Fix login validation
- Update database schema
- Refactor authentication service

## 7. Coding Guidelines

- Write simple, readable and maintainable code.
- Use meaningful names and follow existing conventions.
- Avoid duplication, overengineering and unnecessary dependencies.
- Comment important or complex logic only.
- Remove unused code and imports introduced by your changes.
- Keep changes focused on the assigned issue.
- Follow framework conventions and official project requirements.

## 8. Pull Requests and Code Reviews

Provide a short description and reference the corresponding issue. Verify changes before requesting a review from another team member. Resolve review feedback before merging. Merge dev into main for stable versions only.

## 9. Security and Consistency

- Never commit passwords, API keys or access tokens.
- Use environment variables for sensitive configuration.
- Validate and sanitize input on the backend.
- Use parameterized database queries and proper authorization checks.
- Verify tenant membership and enforce tenant isolation.
- Follow the official ticket state machine and keep shared behavior consistent across role modules.

## 10. Testing

- Verify new features and bug fixes before merging.
- Ensure existing functionality continues to work.
- Do not merge known broken functionality.
- Automated testing is an optional project Extra Task.
- Add automated tests if agreed upon by the team.
- If the Testing Extra Task is selected, test one role using frontend end-to-end tests OR backend unit tests, with a mocked database or a database created within the tests.

## 11. AI-Assisted Development

Use AI tools only in accordance with the course requirements. Review, understand and verify generated code. Do not share sensitive information or introduce unnecessary dependencies. Document AI-assisted development where required. Each team member remains responsible for their contributions and must be able to explain and modify their code independently.
