---
name: portfolio-audit
description: Runs a quick audit of the POEMA portfolio to identify issues, gaps, and improvement opportunities. Returns a structured report without making any changes.
argument-hint: "[focus] e.g., 'content', 'seo', 'accessibility', 'full'"
disable-model-invocation: true
context: fork
agent: portfolio-analyst
allowed-tools: Read, Grep, Glob, Bash
---

# Portfolio Audit

Perform a comprehensive audit of the POEMA portfolio section.

## Focus Area

$ARGUMENTS

If no focus area specified, run a full audit covering all areas.

## Instructions

1. Read all portfolio-related files:
   - Data: `src/data/case-studies/`
   - Pages: `src/app/[locale]/portfolio/`
   - Components: `src/components/portfolio/`
   - i18n: `src/messages/ko.json` and `src/messages/en.json`

2. Analyze each area per your audit checklist

3. Produce the structured audit report

4. Be specific with file paths and line numbers

5. Prioritize findings by impact on production readiness

Do NOT make any changes to files. This is a read-only audit.
