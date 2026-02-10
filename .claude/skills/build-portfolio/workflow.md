# Portfolio Build Workflow Reference

## Agent Routing Map

| Task Type | Agent | Model | Why |
|-----------|-------|-------|-----|
| Code analysis, auditing | portfolio-analyst | haiku | Fast, cheap, read-only |
| Content writing, i18n | portfolio-content | sonnet | Best for creative writing |
| UI implementation | portfolio-developer | inherit | Most capable for complex code |
| SEO, metadata | portfolio-seo | sonnet | Structured data patterns |
| Build validation | portfolio-qa | haiku | Fast, systematic checks |

## Dependency Graph

```
Phase 1: AUDIT
    |
    v
Phase 2: PLAN
    |
    +---> Phase 3a: CONTENT ---+
    |                          |
    +---> Phase 3b: DEVELOP ---+---> Phase 4: QA ---> Phase 5: REPORT
    |                          |
    +---> Phase 3c: SEO -------+
```

- 3a, 3b, 3c can run in parallel when independent
- 3c (SEO) may depend on 3a (content) if metadata references content
- Phase 4 must wait for ALL build phases to complete

## Agent Spawn Patterns

### Parallel Spawn (Independent Tasks)
```
Use the Task tool to spawn three agents in parallel:
1. portfolio-content for content tasks
2. portfolio-developer for development tasks
3. portfolio-seo for SEO tasks
```

### Sequential Spawn (Dependent Tasks)
```
1. First spawn portfolio-content for content updates
2. Wait for completion
3. Then spawn portfolio-seo (references updated content)
4. Then spawn portfolio-developer (may need updated data)
```

### Retry Spawn (After QA Failure)
```
1. Parse QA failure report
2. Identify responsible agent
3. Spawn that agent with specific fix instructions
4. Re-run portfolio-qa
```

## Quality Gate Criteria

### Gate 1 (Post-Audit)
- Audit report is structured and complete
- All portfolio files were analyzed
- Findings are categorized by severity

### Gate 2 (Post-Plan)
- All critical issues have assigned fixes
- Tasks are prioritized and assigned to agents
- Dependencies between tasks are identified

### Gate 3 (Post-Build)
- All spawned agents completed without errors
- No file conflicts between parallel agents
- Changes are consistent with project patterns

### Gate 4 (Post-QA)
- TypeScript compilation: 0 errors
- ESLint: 0 errors
- Next.js build: successful
- All routes generate correctly
- Data integrity: no critical gaps

## Common Failure Scenarios

### Build Fails After Content Changes
- **Cause**: New i18n keys added but not in both languages
- **Fix**: Spawn portfolio-content to add missing translations

### TypeScript Errors After Development
- **Cause**: Interface mismatch or missing imports
- **Fix**: Spawn portfolio-developer with specific error messages

### SEO Changes Break Build
- **Cause**: Invalid metadata format or missing imports
- **Fix**: Spawn portfolio-seo with build error details

### Infinite QA Loop
- **Prevention**: Maximum 2 retry cycles
- **Fallback**: Report all issues and let user decide
