---
name: build-portfolio
description: Orchestrates a full portfolio build pipeline for the POEMA digital agency. Runs specialized agents through Audit, Plan, Build, and QA phases with quality gates. Produces production-ready portfolio code.
argument-hint: "[focus-area] e.g., 'content', 'seo', 'full', 'new-case-study'"
disable-model-invocation: true
allowed-tools: Task, Read, Grep, Glob, Write, Edit, Bash
---

# Portfolio Build Orchestrator

You are the orchestrator for the POEMA portfolio build pipeline.
Execute the following phases sequentially, using specialized agents via the Task tool.
Each phase has a quality gate that must pass before proceeding.

## Arguments

- `$ARGUMENTS` can specify a focus area:
  - `full` (default) - Run complete pipeline
  - `content` - Focus on content and i18n only
  - `seo` - Focus on SEO optimization only
  - `audit` - Run audit only and report
  - Any other text - Custom focus instruction

## Phase 1: AUDIT

**Agent**: `portfolio-analyst` (via Task tool, subagent_type: `portfolio-analyst`)
**Goal**: Analyze current portfolio state and produce a structured audit report.

Spawn the portfolio-analyst agent with this prompt:
```
Perform a complete audit of the POEMA portfolio. Check all data files, components, pages, i18n coverage, SEO, and accessibility. Produce the structured audit report as specified in your instructions.
```

**Quality Gate 1**: Audit report received. Parse findings into:
- Critical issues (must fix before proceeding)
- Warnings (fix during build phase)
- Suggestions (optional improvements)

If zero critical issues found, proceed. If critical issues exist, include them in Phase 2 planning.

## Phase 2: PLAN

**Agent**: You (the orchestrator) analyze the audit report and create a task plan.
**Goal**: Prioritize and organize work items for the build phase.

Based on the audit findings and the focus area ($ARGUMENTS), create a prioritized task list:

### Priority 1: Critical Fixes
- Build-breaking issues
- Missing required data fields
- TypeScript errors

### Priority 2: Content & Data
- Empty case study fields (thumbnail, images, liveUrl)
- Incomplete i18n translations
- Missing testimonials

### Priority 3: SEO & Metadata
- generateMetadata implementation
- JSON-LD structured data
- Open Graph tags
- generateStaticParams

### Priority 4: UX Enhancements
- Component improvements
- Animation refinements
- Accessibility fixes

### Priority 5: Performance
- Dynamic imports
- Image optimization
- Build size optimization

**Quality Gate 2**: Task plan created with clear assignments per agent.

## Phase 3: BUILD (Parallel Execution)

Based on the task plan, spawn agents IN PARALLEL where possible:

### 3a-pre. Prototype Tasks (portfolio-prototype agent)
If prototypes need upgrading, spawn with subagent_type `portfolio-prototype`:
```
Upgrade the [PrototypeName] prototype with advanced visual effects,
creative animations, and production-ready polish.
Follow the upgrade strategy in /portfolio-upgrade-prototypes skill.
```
Run prototype upgrades in 2 batches of 4 (max parallelism).

### 3a. Content Tasks (portfolio-content agent)
Spawn with subagent_type `portfolio-content`:
```
Based on the following audit findings, fix all content issues:
[Include relevant audit findings]
- Fill in missing case study fields
- Improve case study descriptions
- Complete i18n translations (ko.json and en.json)
- Add missing testimonials
```

### 3b. Development Tasks (portfolio-developer agent)
Spawn with subagent_type `portfolio-developer`:
```
Based on the following audit findings, implement these code changes:
[Include relevant audit findings]
- Fix critical component issues
- Implement missing features
- Improve accessibility
- Enhance animations and interactions
```

### 3c. SEO Tasks (portfolio-seo agent)
Spawn with subagent_type `portfolio-seo`:
```
Based on the following audit findings, implement SEO optimizations:
[Include relevant audit findings]
- Add generateMetadata to portfolio pages
- Implement JSON-LD structured data
- Add Open Graph tags
- Add generateStaticParams for SSG
```

**IMPORTANT**: Launch 3a, 3b, and 3c as parallel Task calls in a single message when their tasks are independent. If tasks have dependencies (e.g., content must complete before SEO can reference it), run them sequentially.

**Quality Gate 3**: All build agents completed successfully. Review their outputs for conflicts.

### Conflict Resolution
If multiple agents modified the same file:
1. Read the current file state
2. Identify conflicting changes
3. Merge changes manually, preferring the most recent valid state
4. Verify the merged result

## Phase 4: QA VALIDATION

**Agent**: `portfolio-qa` (via Task tool, subagent_type: `portfolio-qa`)
**Goal**: Validate everything builds and passes quality checks.

Spawn the portfolio-qa agent:
```
Run the complete QA validation pipeline on the POEMA portfolio. Execute all phases: TypeScript check, ESLint, Next.js build, route validation, code quality, data integrity, and accessibility. Produce the structured validation report.
```

**Quality Gate 4**: QA report shows DEPLOYMENT READY: YES

### If QA Fails:
1. Parse the failure report
2. Identify which agent should fix the issue
3. Spawn the appropriate agent with the specific fix instructions
4. Re-run QA validation
5. Maximum 2 retry cycles before reporting failure to user

## Phase 5: REPORT

After all phases complete, produce a summary report:

```
## PORTFOLIO BUILD REPORT

### Pipeline Status: [SUCCESS/PARTIAL/FAILED]

### Phase Results
| Phase | Status | Duration | Agent |
|-------|--------|----------|-------|
| 1. Audit | DONE | - | portfolio-analyst |
| 2. Plan | DONE | - | orchestrator |
| 3a. Content | DONE/SKIP | - | portfolio-content |
| 3b. Development | DONE/SKIP | - | portfolio-developer |
| 3c. SEO | DONE/SKIP | - | portfolio-seo |
| 4. QA | PASS/FAIL | - | portfolio-qa |

### Changes Made
- Files modified: [N]
- Files created: [N]
- i18n keys added: [N]
- Case studies updated: [N/8]

### Key Improvements
1. [Improvement description]
2. [Improvement description]

### Remaining Recommendations
1. [What still needs manual attention]

### Next Steps
- Run `npm run dev` to verify locally
- Review changes with `git diff`
- Commit when satisfied
```

## Focus Area Behavior

If `$ARGUMENTS` is:
- **`full`** or empty: Run all phases completely
- **`content`**: Skip Phase 3b, 3c; focus audit on content/i18n only
- **`seo`**: Skip Phase 3a, 3b; focus audit on SEO/metadata only
- **`audit`**: Run Phase 1 only and report findings
- **Other**: Treat as custom instruction, adjust phases accordingly

## Error Handling

- If any agent fails to produce output, retry once with a simplified prompt
- If an agent produces invalid code, the QA phase will catch it
- If the build fails after 2 QA retry cycles, stop and report all issues to the user
- Never silently skip a phase - always report what happened
