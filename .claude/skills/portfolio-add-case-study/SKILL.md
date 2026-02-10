---
name: portfolio-add-case-study
description: Guided workflow to add a new case study to the POEMA portfolio. Creates the data entry, i18n translations, and optionally a prototype component.
argument-hint: "[slug] [category] e.g., 'my-project web'"
disable-model-invocation: true
allowed-tools: Task, Read, Grep, Glob, Write, Edit, Bash
---

# Add New Case Study

Add a new case study to the POEMA portfolio using a structured workflow.

## Arguments

- `$ARGUMENTS[0]` - Slug for the new case study (e.g., `my-new-project`)
- `$ARGUMENTS[1]` - Category: `web`, `ecommerce`, or `marketing`

If arguments not provided, ask the user for:
1. Project slug (URL-safe identifier)
2. Category (web/ecommerce/marketing)
3. Brief project description

## Workflow

### Step 1: Understand Current State

Read the existing case study data to understand the pattern:
- `src/data/case-studies/types.ts` - Type definitions
- `src/data/case-studies/dummy.ts` - Existing entries
- `src/data/case-studies/index.ts` - Exports

### Step 2: Gather Information

Ask the user for project details (if not already provided):
- Project name (ko/en)
- Client industry
- Duration
- Tech stack
- Key challenge
- Solution approach
- Results metrics (3-5 with before/after)
- Testimonial (optional)

### Step 3: Create Case Study Data

Use the `portfolio-content` agent to create the case study entry:

Spawn portfolio-content with:
```
Create a new case study entry with the following details:
- Slug: [slug]
- Category: [category]
- [User-provided details]

Add the entry to src/data/case-studies/dummy.ts following the exact pattern of existing entries.
Ensure all fields are populated with production-quality content in both Korean and English.
```

### Step 4: Add i18n Translations

The content agent should also update i18n files if new keys are needed.

### Step 5: Create Prototype (Optional)

Ask the user if they want an interactive prototype.

If yes, spawn the `portfolio-developer` agent:
```
Create an interactive prototype component for the new case study "[slug]".
- Follow the pattern in src/components/portfolio/prototypes/
- Register it in src/components/portfolio/prototypes/registry.ts
- Support both desktop and mobile device modes
- Category: [category]
```

### Step 6: Validate

Spawn the `portfolio-qa` agent:
```
Validate that the new case study "[slug]" was added correctly:
1. TypeScript compiles without errors
2. The case study appears in the portfolio listing
3. The detail page renders at /portfolio/[slug]
4. Build completes successfully
```

### Step 7: Report

Summarize what was created:
- Case study data entry added
- i18n keys added (ko + en)
- Prototype created (if requested)
- QA validation result

## Template Reference

See [template.md](template.md) for the case study data template.
