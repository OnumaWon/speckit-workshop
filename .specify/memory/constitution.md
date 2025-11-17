# Photo Organizer Constitution

## Core Principles

### I. Simplicity First
The application MUST prioritize vanilla HTML, CSS, and JavaScript where possible. Framework usage (React) is limited to UI state management. No unnecessary abstractions or over-engineering.

**Normative statements:**
- MUST avoid unnecessary dependencies
- SHOULD use native browser APIs before libraries
- MUST keep bundle size minimal

### II. Client-Side Only
All data processing and storage MUST occur on the client. Images are never uploaded to any server.

**Normative statements:**
- MUST use client-side SQLite (sql.js)
- MUST NOT send photos or metadata to external services
- SHOULD work offline after initial load

### III. Performance First
The application MUST meet defined performance thresholds to ensure usability with large photo collections.

**Normative statements:**
- MUST load main page in under 2 seconds (SC-004)
- MUST handle 100 albums × 500 photos without degradation (SC-002)
- SHOULD use virtualization for large lists
- MUST implement lazy loading for images

### IV. Accessibility & Usability
The application SHOULD be accessible to users with disabilities and MUST provide intuitive interfaces.

**Normative statements:**
- SHOULD meet WCAG 2.1 AA standards
- MUST support keyboard navigation for all interactions
- MUST provide clear visual feedback for drag operations
- SHOULD include ARIA labels where appropriate

### V. Test-Driven Quality
Features SHOULD be independently testable and MUST include manual test verification for user stories.

**Normative statements:**
- MUST include manual test procedures for each user story
- SHOULD include automated tests where feasible
- MUST verify acceptance criteria before marking tasks complete

## Development Workflow

### Quality Gates
- **Phase 0**: Constitution compliance check required before starting implementation
- **Phase 1-2**: Foundation tasks must complete before UI work
- **Phase 3**: Each user story must pass independent tests before next story begins

## Governance

This constitution supersedes conflicting implementation preferences. Amendments require explicit documentation and approval. All tasks must be validated against these principles.

**Version**: 1.0.0 | **Ratified**: 2025-11-17 | **Last Amended**: 2025-11-17
