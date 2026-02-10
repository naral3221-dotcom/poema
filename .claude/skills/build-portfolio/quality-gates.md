# Portfolio Quality Gates

## Gate Definitions

### Gate 1: Audit Complete
**Trigger**: After portfolio-analyst returns
**Criteria**:
- [ ] Audit report has SUMMARY section with scores
- [ ] All 7 audit areas covered (data, i18n, SEO, components, performance, accessibility, routing)
- [ ] Findings categorized as Critical/Warning/Suggestion
- [ ] Specific file paths included for each finding

**Action on fail**: Re-run audit with more specific prompts

### Gate 2: Plan Approved
**Trigger**: After orchestrator creates task plan
**Criteria**:
- [ ] All critical issues from audit have assigned fixes
- [ ] Each task assigned to specific agent
- [ ] Dependencies between tasks identified
- [ ] Focus area ($ARGUMENTS) properly scoped

**Action on fail**: Revise plan

### Gate 3: Build Complete
**Trigger**: After all build agents return
**Criteria**:
- [ ] All spawned agents completed without runtime errors
- [ ] Each agent confirmed changes made
- [ ] No file conflicts detected (check same files modified by multiple agents)

**Conflict detection**:
1. Collect file lists from each agent's output
2. Find intersection of modified files
3. If conflicts: read files, manually merge, verify

**Action on fail**: Re-run failed agent with specific error context

### Gate 4: QA Passed
**Trigger**: After portfolio-qa returns
**Criteria**:
- [ ] TypeScript: 0 errors
- [ ] ESLint: 0 errors
- [ ] Build: successful
- [ ] Routes: all verified
- [ ] Data: no critical gaps
- [ ] DEPLOYMENT READY: YES

**Action on fail** (max 2 retries):
1. Parse failure details
2. Route to appropriate agent:
   - TypeScript/Build errors → portfolio-developer
   - Content/Data errors → portfolio-content
   - SEO errors → portfolio-seo
3. Re-run portfolio-qa after fix

## Production Readiness Checklist

### Must Have (Blocking)
- [ ] Zero TypeScript errors
- [ ] Zero ESLint errors
- [ ] Successful Next.js build
- [ ] All routes generate (ko + en)
- [ ] All case studies render without errors

### Should Have (Warning)
- [ ] All case study fields populated
- [ ] Complete i18n coverage
- [ ] generateMetadata on all pages
- [ ] Semantic HTML structure
- [ ] No hardcoded strings

### Nice to Have (Suggestion)
- [ ] JSON-LD structured data
- [ ] Open Graph images
- [ ] Lighthouse score > 90
- [ ] Full accessibility compliance
- [ ] All prototypes working
