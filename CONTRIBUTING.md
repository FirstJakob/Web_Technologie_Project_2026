# Contributing Guidelines

## 1. Project Overview

This repository contains the Multi-tenant Service Platform
for the Web Technologies course 2026/27.

## 2. Technology Stack

- Frontend: Angular 22
- Backend: Node.js and Express
- Database: PostgreSQL
- Version Control: Git and GitHub
- Project Management: GitHub Projects

## 3. Repository Structure

- `frontend/` - Angular frontend
- `backend/` - Express backend and REST API
- `database/` - Database scripts and configuration
- `docs/` - Project documentation
- `.github/` - GitHub configuration and templates

## 4. Branch Strategy

- `main` - Stable project version
- `dev` - Shared development branch
- `feature/*` - New features
- `fix/*` - Bug fixes
- `refactor/*` - Code improvements
- `docs/*` - Documentation changes
- `setup/*` - Project configuration

Always create new development branches from `dev`.

Do not push directly to `main` or `dev`.
Use pull requests to integrate changes.

### Branch Naming Examples

- `feature/12-user-registration`
- `fix/24-login-validation`
- `refactor/31-database-access`
- `docs/update-readme`

Use the issue number in the branch name when available.

## 5. Issue Management

Use the provided GitHub issue templates:

- Feature Request
- Bug Report
- Technical Task

Assign issues to the responsible team members.
Add appropriate labels, priorities and estimates.
Define clear requirements before starting implementation.

## 6. Development Workflow

1. Select an issue from the GitHub Project.
2. Assign the issue to yourself.
3. Move the issue to In progress.
4. Update your local `dev` branch.
5. Create a new development branch.
6. Implement and test your changes.
7. Commit and push your changes.
8. Create a pull request targeting `dev`.
9. Move the issue to In review.
10. Address review feedback.
11. Merge the pull request after approval.
12. Close the issue and move it to Done.

## 7. Commit Messages

Write short and meaningful commit messages in English.

Examples:

- Add user registration
- Fix login validation
- Update database schema
- Refactor authentication service
- Add unit tests for user service

Keep commits focused on related changes.

## 8. Coding Guidelines

- Write clean, readable and maintainable code.
- Use meaningful variable and function names.
- Follow the existing project structure.
- Avoid unnecessary code duplication.
- Comment complex or important logic.
- Remove unused code and imports.
- Keep changes focused on the assigned issue.
- Follow the conventions of the selected frameworks.

## 9. Pull Requests and Code Reviews

- Create pull requests targeting `dev`.
- Provide a short description of the changes.
- Reference the corresponding issue.
- Test changes before requesting a review.
- Request a review from another team member.
- Resolve review feedback before merging.
- Merge `dev` into `main` only for stable versions.

## 10. Testing

- Test new features and bug fixes.
- Add or update automated tests where appropriate.
- Ensure existing tests continue to pass.
- Do not merge known broken functionality.

## 11. Security

- Never commit passwords, API keys or access tokens.
- Store sensitive configuration in environment variables.
- Validate user input on the server.
- Use parameterized database queries.
- Verify authentication and authorization.
- Ensure strict data isolation between tenants.
- Never trust client-provided tenant identifiers without validation.

## 12. AI-Assisted Development

AI tools such as GitHub Copilot may be used in accordance
with the course requirements.

- Review and understand all AI-generated code.
- Verify generated code for errors and security issues.
- Follow the existing project architecture.
- Do not share sensitive information with AI tools.
- Do not introduce unnecessary dependencies.
- Test AI-generated code before committing it.

Each team member remains responsible for their own contributions.
