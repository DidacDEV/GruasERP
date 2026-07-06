# Coding Rules

# Purpose

These rules define how code must be written throughout the entire project.

Every AI agent must follow them.

Consistency is more important than personal preference.

---

# Core Principles

Always prioritize:

1. Readability
2. Simplicity
3. Maintainability
4. Consistency

Never sacrifice readability for clever code.

---

# General Rules

Write code as if another developer will maintain it.

Avoid unnecessary complexity.

Keep files organized.

Remove dead code.

Never duplicate logic.

Reuse existing code whenever possible.

---

# Naming

Use English for all code.

Examples:

Customer

Vehicle

Invoice

Service

Dashboard

Expense

Never mix English and Spanish/Catalan inside the code.

---

# Variables

Use descriptive names.

Good

customerName

serviceDate

invoiceNumber

Bad

x

tmp

data

test

---

# Functions

Functions should have one responsibility.

Prefer small functions.

Avoid functions longer than approximately 40-50 lines unless there is a good reason.

---

# Components

Frontend components should be reusable.

If code will probably be reused,

create a component.

Otherwise,

keep it simple.

---

# Comments

Do not explain obvious code.

Use comments only when explaining decisions.

Good

// We calculate the price here because discounts depend on the insurance company.

Bad

// Increase counter by one.

---

# TypeScript

Always use TypeScript types.

Avoid "any".

Prefer explicit typing.

---

# Python

Use type hints whenever possible.

Example

def create_customer(name: str) -> Customer:

Avoid untyped functions.

---

# API

Routes should only handle HTTP.

Business logic belongs elsewhere.

Do not place complex logic inside API endpoints.

---

# Database

Never execute raw SQL unless necessary.

Prefer SQLAlchemy.

Always think before modifying the database schema.

---

# Error Handling

Handle expected errors.

Return meaningful messages.

Never hide exceptions silently.

---

# Imports

Keep imports organized.

Remove unused imports.

Avoid circular imports.

---

# Formatting

Use Prettier for frontend.

Use Black for Python when configured.

Do not manually fight the formatter.

---

# File Size

Avoid huge files.

If a file becomes difficult to navigate,

consider splitting it.

---

# Folder Structure

Do not create folders without a reason.

Avoid deeply nested folders.

Simple structure is preferred.

---

# Dependencies

Before adding a dependency,

ask:

Can this be solved without another library?

Avoid dependency bloat.

---

# Performance

Do not optimize prematurely.

First make it correct.

Then make it readable.

Finally optimize if necessary.

---

# Security

Never expose secrets.

Never commit .env.

Always validate user input.

Never trust external data.

---

# Git

Small commits.

Clear commit messages.

One logical change per commit whenever possible.

---

# Documentation

If architecture changes,

documentation must also change.

Keep documentation synchronized with the code.

---

# AI Behaviour

Before writing code:

Understand the existing codebase.

Reuse existing patterns.

Maintain consistency.

If requirements are unclear,

ask concise questions.

Never invent functionality.

---

# Final Rule

The objective is not to write the most advanced code.

The objective is to write software that remains understandable, maintainable and reliable for many years.