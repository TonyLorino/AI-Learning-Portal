# YouTube Learning Path Strategy

## Query Rules
- Use multiple queries by level (beginner → expert) to diversify results.
- Keywords emphasize tutorials, fundamentals, and system design.
- Enforce `safeSearch=strict` and English relevance.

## Caching and Rate Limits
- Use Next.js fetch revalidation (1 hour) for API results.
- Cache by query rule, then merge and de-duplicate results.

## Fallback Strategy
- If API key is missing or quota is exceeded, return curated fallback list.
- Show banner in UI when fallback mode is active.

## Quality Filters (Future)
- Prefer reputable channels and minimum view thresholds.
- Optionally allow manual whitelisting for corporate approval.
