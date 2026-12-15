# DATA

- Page content is stored in a standard file/folder system, stored at: `WIKI_PATH`
- User profiles are stored in a SQLite database at: `DB_PATH`
- Index is stored in a SQLite database at: `INDEX_DB_PATH`, this is safe to delete and will regenerate on startup

Page content is structured in the following way:

```
${WIKI_PATH}/
    _index.md <--- Wiki Home Page
    asset.jpg
    my-path.md
    my-path/
        amazing-page.md
        another-asset.pdf
```

## Frontmatter
Markdown files can embed metadata into the page. It is expected to be in the YAML format.

Example:

```md
---
title: "Amazing Page"
---

My amazing page
```

When creating/editing a page a few fields will be set:

- `title`
- `createdAt`
- `updatedAt`

Unknown fields will be ignored, however will not get removed from the page.
