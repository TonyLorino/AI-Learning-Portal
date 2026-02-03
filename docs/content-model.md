# Content Model

## Storage Strategy
- V1 content is stored as TypeScript modules under `src/content/` for speed and simplicity.
- Future: move to MDX or CMS when volume grows. Content objects already include `slug`, `level`, `topics`, and `audience` to ease migration.

## Content Types

### PageSection
- `id`: stable identifier
- `title`: section title
- `summary`: short description
- `level`: beginner | intermediate | advanced | expert
- `topics`: array of taxonomy topics
- `audience`: roles (pm, analyst, sales, engineer, leadership)

### GlossaryTerm
- `term`: glossary term
- `definition`: short definition
- `whyItMatters`: business-oriented explanation
- `level`: beginner | intermediate | advanced | expert
- `topics`: related taxonomy topics

### LearningVideo
- `id`: YouTube video ID
- `title`: video title
- `channel`: channel name
- `level`: beginner | intermediate | advanced | expert
- `duration`: optional
- `url`: YouTube link

## MDX Structure (Future)
- `content/overview/*.mdx`
- `content/advanced/*.mdx`
- `content/expert/*.mdx`
- `content/glossary/*.mdx`

Frontmatter fields (MDX):
- `title`, `summary`, `level`, `topics`, `audience`, `updatedAt`
