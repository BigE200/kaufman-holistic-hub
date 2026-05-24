## Code Cleanup Pass — Audit First, Prune Second

The goal is a leaner codebase without breaking anything that works. We'll run automated audits, present findings in categories, and only delete after you approve each category.

### Phase 1 — Audit (read-only, no changes)

I'll run four scans and produce a single findings report:

1. **Unused files & exports** — `knip` against the repo. Catches orphaned components, unused exports, dead routes.
2. **Unused npm dependencies** — `depcheck`. The `package.json` already has suspects: `@huggingface/transformers` (huge bundle, no obvious use), several `@radix-ui/*` packages, `recharts`, `embla-carousel`, `input-otp`, `react-day-picker`.
3. **Duplicate / near-duplicate components** — diff scan. Known: `LeadMagnetSection` vs `SleepResetLeadMagnet` (~90% overlap). Likely more in section components.
4. **Junk grep** — `console.log`, `// TODO`, commented-out blocks, unused imports flagged by ESLint.

Deliverable: a categorized report like:
```
A. Unused files (12)         — safe to delete
B. Unused deps (6)           — safe to remove, ~MB bundle savings
C. Duplicated components (2) — consolidate into 1 configurable
D. Console.logs (8)          — strip
E. Drift: sitemap/posts.ts   — reconcile
```

### Phase 2 — You approve which categories to act on

For each category I list the exact files/packages/lines. You say "do A, B, D, skip C for now" or similar. Nothing gets touched without that approval.

### Phase 3 — Execute approved cleanups

Surgical edits only. After each category I verify the build still passes and the key flows (HubSpot form submit, AI Chat, blog rendering, sitemap) still work.

### Explicitly out of scope

- AI Chat edge function, HubSpot integration, Supabase RLS, auth — load-bearing, no touch
- Rewriting working components for "elegance"
- Design system refactors
- Performance micro-optimizations without a measured problem
- Any blog post content changes

### What you'll see next

When you implement this plan, I'll run the audits and come back with the findings report — no deletions yet. That's the decision point.
