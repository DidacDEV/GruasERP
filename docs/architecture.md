# Architecture

# General Structure

The project is divided into three main parts.

Frontend

- Next.js
- User Interface

Backend

- FastAPI
- Business logic
- REST API

Database

- PostgreSQL
- Persistent storage

---

# Communication

Frontend

↓

REST API

↓

Backend

↓

Database

---

# Responsibilities

Frontend

- Display information
- User interaction

Backend

- Validate data
- Execute business rules
- Connect to database

Database

- Store information
- Maintain data integrity

---

# Architecture Principles

Keep layers independent.

Business logic belongs to the backend.

Database is the source of truth.

Frontend should remain lightweight.