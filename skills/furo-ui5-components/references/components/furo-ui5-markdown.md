---
title: furo-ui5-markdown
tags: [markdown, md, render, formatted-text, html, display]
category: Display
use-when: Use to display rich text authored in markdown from a data field.
---

# furo-ui5-markdown

> Renders bound markdown text as formatted HTML.

**Class:** `FuroUi5Markdown`
**Import:** `import "@furo/ui5/markdown"`
**Import type:** `import type { FuroUi5Markdown } from "@furo/ui5/markdown"`
**Category:** Display

**Related:** [`furo-ui5-text-input`](furo-ui5-text-input.md)

## Overview

`furo-ui5-markdown`

 Renders given md data directly to html.

 #### Stream rendering
 The stream rendering mode renders the pure markdown while the stream is running and makes a final render with all added plugins.
 This save a lot of resources by not rendering incomplete mermaid, svg or any other custom renderers.

 ##### In combination with field nodes
 - To notify the stream started, send a `FieldNode` event `stream-begins`.
 - To notify the stream has ended send a `FieldNode` event `stream-ends`.

 ##### When using the properties directly (html with js)
 - Enable the streaming mode by setting the property `streaming` to true (or adding the boolean attribute `streaming`).
 - Assign the complete, accumulated markdown string (not the chunks) to `markdown` on every stream update.
 - To notify the stream has ended set `streaming` to false (or remove the attribute). The current markdown is then
   rendered once more with the final renderer; re-assigning `markdown` is not required.
 - Note: `streaming="false"` is still truthy (HTML boolean attribute semantics), remove the attribute instead.

#### Adding custom renderers

## Attributes

| Attribute | Type | Default | Description |
|-----------|------|---------|-------------|
| `markdown` | `string` | - | The markdown string to render |
| `streaming` | `boolean` | - | Enables the lightweight stream renderer. |
