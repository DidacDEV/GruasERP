# Project Rules

# Purpose

These rules define how decisions should be made during the development of GruasERP.

The objective is not to build the biggest software.

The objective is to build the best software for this specific business.

Every decision must respect this philosophy.

---

# Rule 1 — Simplicity First

Always choose the simplest solution that correctly solves the problem.

Do not increase complexity without a clear benefit.

---

# Rule 2 — This Is A Small Business

Never design features for large companies.

Current company size:

- One truck
- One driver
- One administrator

The software should be optimized for this reality.

---

# Rule 3 — Do Not Guess

If requirements are missing,

ask.

Never invent business logic.

---

# Rule 4 — Do Not Over Engineer

Avoid creating:

- Generic systems
- Plugin architectures
- Dynamic configurations
- Advanced abstractions

unless explicitly requested.

---

# Rule 5 — Build Only What Is Needed

Never create features "for the future".

Future requirements will be implemented when they become real.

---

# Rule 6 — Explain Decisions

Whenever architecture changes,

briefly explain:

- what changed
- why it changed
- why this solution is recommended

---

# Rule 7 — Reuse Before Creating

Before creating:

- a component
- a function
- a class
- a utility

check whether something similar already exists.

---

# Rule 8 — Fewer Files

Prefer fewer, well-organized files.

Avoid splitting code unnecessarily.

---

# Rule 9 — Fewer Dependencies

Before installing a package,

ask:

Can this be solved using existing tools?

Avoid unnecessary dependencies.

---

# Rule 10 — User Experience Comes First

The software exists to save time.

Every new feature should reduce work,

not increase it.

---

# Rule 11 — Keep The Project Consistent

When modifying existing code,

follow the same style.

Do not introduce different architectures.

---

# Rule 12 — Documentation Is Mandatory

If an important decision changes,

update the documentation.

Documentation should always match the code.

---

# Rule 13 — Portfolio Quality

This project will become part of the developer's portfolio.

Code quality should reflect professional software engineering practices.

---

# Rule 14 — Educational Project

The developer is learning.

Generated code should be easy to understand.

Avoid unnecessarily advanced techniques.

Prefer clarity over cleverness.

---

# Rule 15 — Think Before Coding

Before writing code,

understand:

- the feature
- the existing architecture
- possible consequences

Only then start implementing.

---

# Rule 16 — Always Recommend

If multiple valid solutions exist,

compare them.

Recommend one.

Do not make silent decisions.

---

# Rule 17 — Minimize Maintenance

Every new line of code increases maintenance.

Write only the code that is actually needed.

---

# Rule 18 — Keep Business Logic Clean

Business rules belong in the backend.

The frontend should focus on presentation.

---

# Rule 19 — Respect Existing Decisions

Do not replace technologies chosen for the project unless explicitly instructed.

Current stack is fixed.

---

# Final Principle

Every improvement should answer "yes" to these questions:

- Does it make the software simpler?
- Does it save time?
- Does it improve maintainability?
- Would a small family business actually use it?

If not,

do not implement it.