| Issue | Mistake / Fix | Version attempted |
|---|---|---|
| Mermaid not shown | Original broken (no escaping) | v1.1.0 |
| Mermaid not shown | Added `#quot;/#59;/#40;/#41;/#91;/#93;` escaping (parser error) | v1.2.0 |
| Mermaid not shown | Switched to standard HTML entities (`&quot;/&#59;/&#40;/&#41;`) (still parser error) | v1.3.0 |
| Mermaid not shown | Changed `securityLevel` back to `"strict"` (still `.default` access error) | v1.4.0 |
| Mermaid not shown | Fixed `.default` access: `(m.default \|\| m).initialize()` + `return m.default \|\| m` | v1.4.1 |
| Theme switch | Added ThemeToggle (only `html` class, site colors unchanged) | v1.2.0 |
| Theme switch | Updated ThemeToggle to change `body` bg/text + meta `theme-color`; removed hardcoded `body { background: #020617; }` | v1.3.0 |
| Theme switch | Unchanged (deployed with v1.4.0/1.4.1) | v1.4.0/1.4.1 |
