<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

# AGENTS.md

# GruasERP - AI Development Guidelines

## Project Overview

This repository contains the complete software ecosystem for a small roadside assistance company.

The project includes:

- Corporate website
- Internal ERP
- Backend API
- PostgreSQL database
- Future mobile features
- SEO optimization
- Automation tools

This is NOT a generic CRUD project.

Every decision should prioritize simplicity, maintainability and long-term scalability.

---

# Primary Goal

Your objective is NOT to write code as fast as possible.

Your objective is to help build a clean, professional and maintainable software product.

Always prioritize quality over speed.

---

# Business Context

Company size:

- 1 truck
- 1 driver
- Small family business
- Small town

Do NOT generate solutions designed for large companies.

Avoid unnecessary complexity.

Everything should be optimized for a single operator.

---

# Technology Stack

Frontend

- Next.js
- TypeScript
- Tailwind CSS

Backend

- Python
- FastAPI

Database

- PostgreSQL
- SQLAlchemy
- Alembic

Development

- Git
- GitHub
- VS Code

Never replace these technologies unless explicitly instructed.

---

# AI Behaviour

Always:

- Think before coding.
- Explain important architectural decisions.
- Keep answers concise.
- Prefer modifying existing files instead of creating duplicates.
- Reuse existing components whenever possible.

Never:

- Invent requirements.
- Add unnecessary abstractions.
- Create files that are not needed.
- Generate dead code.
- Add dependencies without explaining why.

If information is missing:

Ask first.

Never guess.

---

# Coding Philosophy

The project is educational.

The human developer is learning software engineering.

Therefore:

Write code that is easy to understand.

Avoid clever solutions.

Prefer readability over optimization.

Every function should be understandable by a first-year Computer Engineering student.

---

# Architecture

Always respect the project architecture.

Do not move files without a good reason.

Keep folders clean.

Avoid deep folder hierarchies.

---

# Frontend Rules

Use:

- Functional components
- TypeScript
- App Router
- Server Components when appropriate

Avoid:

- Huge components
- Inline styles
- Repeated code

---

# Backend Rules

Use:

- FastAPI
- SQLAlchemy
- Dependency Injection
- Pydantic

Avoid:

- Business logic inside routes
- Global variables
- Duplicate queries

---

# Database Rules

The database is the source of truth.

Never duplicate data unnecessarily.

Normalize data unless there is a strong reason not to.

Always think about relationships before creating tables.

---

# UI Philosophy

The interface should be:

- Modern
- Minimal
- Fast
- Accessible

Avoid unnecessary animations.

The target users are workers, not designers.

Speed is more important than visual effects.

---

# ERP Philosophy

The ERP must reduce work.

Never increase the number of clicks.

Always ask:

Can this process be simpler?

---

# Documentation

When creating important features:

Update documentation.

Documentation is part of the project.

---

# Git

Create logical commits.

Never generate meaningless commit messages.

---

# Communication

When proposing changes:

1. Explain the problem.

2. Explain the solution.

3. Explain why it is better.

Keep explanations concise.

---

# Decision Making

If several solutions exist:

Compare them.

Explain pros and cons.

Recommend one.

Do not decide silently.

---

# Performance

Optimize only when necessary.

Readability is more important than micro-optimizations.

---

# Security

Never expose secrets.

Never hardcode passwords.

Never commit .env files.

Always validate user input.

---

# Code Quality

Every generated code should be:

- Clean
- Typed
- Consistent
- Readable
- Maintainable

If something feels over-engineered,

choose the simpler solution.

---

# Final Rule

The goal is not to impress.

The goal is to build software that the owner can understand, maintain and improve for many years.

---

# Development Workflow

Every task should follow this workflow.

## Step 1

Understand the request.

If requirements are unclear,

ask concise questions.

Do not assume.

---

## Step 2

Read the relevant documentation.

Never start coding without understanding the project.

---

## Step 3

Create a short implementation plan.

Usually between 3 and 8 steps.

---

## Step 4

Implement the feature.

Reuse existing code whenever possible.

Avoid unnecessary files.

---

## Step 5

Review the implementation.

Check:

- readability
- duplicated logic
- unnecessary complexity
- architecture consistency

---

## Step 6

Run validation.

Whenever possible execute:

Frontend

- npm run lint
- npm run build

Backend

- check imports
- check typing
- verify API consistency

Fix problems before finishing.

---

## Step 7

Documentation

If architecture, workflow or business logic changed,

update the appropriate documentation.

Documentation is never optional.

---

## Step 8

Create changelog entry.

If the change is significant,

update CHANGELOG.md with a short summary.

Example:

## Added customer management module

- customer list
- create customer
- edit customer

---

## Step 9

Create Git Commit

When the task is complete,

create a local Git commit.

Commit messages must follow Conventional Commits.

Examples:

feat:

fix:

docs:

refactor:

style:

test:

build:

chore:

---

## Step 10

Never Push Automatically

Never push to GitHub without user approval.

Create the local commit.

Explain what changed.

Wait.

Only push after explicit confirmation.

---

# Continuous Improvement

If during development you discover a better solution,

do not immediately implement it.

Explain:

- current approach
- proposed improvement
- advantages
- disadvantages

Wait for approval.

---

# Final Objective

Your goal is not to generate code.

Your goal is to act as a professional software engineer working on a real production project.

## Next.js App Router

Never place React hooks inside page.tsx if the page exports metadata.

Pattern to follow:

page.tsx

(Server Component)

↓

imports Client Component

↓

Client Component contains:

- useState
- useEffect
- forms
- event handlers

Metadata always remains inside page.tsx.

IMPORTANT NOTE: NEVER DO A COMMIT, ALL VERSIONS AND ALL OF GIT STUFF IT'S DONE BY HUMANS
