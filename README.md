# Krane Design System

## Purpose
The Krane Design System is the single source of truth for UI foundations and reusable components across Krane products.

This repository exists to:
- Enforce visual and interaction consistency
- Reduce design and engineering drift
- Provide predictable, versioned UI primitives

This repository does NOT:
- Contain product-specific UI
- Allow ad-hoc overrides from consuming apps
- Act as an experimentation playground

---

## Versioning Strategy
This design system follows Semantic Versioning.

- **Patch (x.y.Z)**  
  Bug fixes, token corrections, non-breaking changes

- **Minor (x.Y.z)**  
  New components, new tokens, backward-compatible changes

- **Major (X.y.z)**  
  Breaking changes that require consumer updates

Applications must pin an explicit version. Floating versions are not allowed.

---

## Consumption Rules
- Applications consume the design system as a dependency
- Tokens and base components must not be overridden
- Composition is allowed only at the application layer
- Any deviation requires a design system change, not a local patch

---

## Contribution Workflow
Direct pushes to `main` are not allowed.

Workflow:
1. Create a feature branch
2. Make changes
3. Open a Pull Request
4. Review + approval
5. Merge to `main`

Branch naming:
- `feature/*`
- `fix/*`
- `chore/*`

---

## Figma ↔ Code Contract
Figma is the source of truth for:
- Design tokens
- Component anatomy
- Naming conventions

Code is the source of truth for:
- Composition
- State handling
- Accessibility
- Performance

No automatic sync without review.

---

## Release Process
- Releases are created via Git tags
- Only maintainers create releases
- Each release includes a changelog
- Breaking changes require migration notes
