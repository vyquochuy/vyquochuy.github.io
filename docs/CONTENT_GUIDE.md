# Content Guide

How to manage projects, articles, and sample content in this Astro Knowledge Hub.

## Adding a Project (`src/content/projects/`)

Create an `.mdx` file under `src/content/projects/`. Required frontmatter fields (validated by Zod in `src/content.config.ts`):

- `title` (string)
- `description` (string)
- `status`: `'completed' | 'in-progress' | 'planned'`
- `categories`: array of `'Backend' | 'AI / Engineering' | 'Security' | 'Data / Tools'`
- `technologies`: non-empty string array
- `order`: non-negative integer

Optional fields: `featured`, `thumbnail`, `thumbnailAlt`, `github`, `demo`, `caseStudy`, `relatedArticles`, `sample`.

## Adding an Article (`src/content/writing/`)

Create an `.mdx` file under `src/content/writing/`. Required frontmatter fields:

- `title` (string)
- `description` (string)
- `date` (`YYYY-MM-DD`)
- `category`: `'Engineering Notes' | 'AI & Experiments' | 'Security Journal' | 'Lessons Learned'`
- `tags`: non-empty string array

Optional fields: `updatedAt`, `draft` (default `false`), `featured` (default `false`), `relatedProjects`, `coverImage: { src, alt }`, `author`, `sample`, `references: [{ title, url }]`.

### MDX Components

- **Callout**:
  ```mdx
  import Callout from '@/components/mdx/Callout.astro';
  <Callout type="note" title="Optional Title">Content</Callout>
  ```
- **Mermaid** (lazy-loaded only on pages using this component):
  ```mdx
  import Mermaid from '@/components/mdx/Mermaid.astro';
  <Mermaid caption="Optional caption" chart={`flowchart LR\n  A --> B`} />
  ```

## Testing Search Locally

Pagefind indexes the static HTML in `dist/` *after* `astro build`. Search does **not** run in `astro dev`. To test search locally:

```powershell
npm run build
npm run preview
```

## Removing Sample Content

Delete the four `sample-*.mdx` files in `src/content/writing/` before final publication:

- `src/content/writing/sample-idempotent-http-apis.mdx`
- `src/content/writing/sample-structured-tool-calling-flow.mdx`
- `src/content/writing/sample-web-crypto-key-isolation-notes.mdx`
- `src/content/writing/sample-draft-hidden-check.mdx`
