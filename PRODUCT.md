# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Anyone who prints documents: students printing essays and assignments, teachers and schools printing handouts and worksheets, office workers printing reports, and the general public. No one group is primary.

## Product Purpose

SparePage finds the formatting in a document that wastes paper and ink when it is printed, and fixes the issues the person accepts. It works like a spell checker for print waste: it lists each issue, the fix, and what it saves. Success means reach and real savings equally: more people using the Chrome extension, and fewer pages and less ink printed.

## Positioning

It runs entirely in the browser: no server, no account with SparePage, no AI. Wordy paragraphs are shortened by a fixed library of plain-language rules, and every change is listed. It changes a document only when the person clicks Apply. It is free and open source under the MIT licence.

## Operating Context

- Google Docs in Google Chrome, through the Chrome extension, which sits in the editor and opens on a tab at the page edge. Sign-in works only in Google Chrome.
- Word files (.docx) through the website's Word file tool, which writes a fixed copy to download.
- Any app's output through the website's PDF check, which finds blank and ink-heavy pages.
- A Word add-in is in testing and not yet available to install.
- Pressing Ctrl+P or Cmd+P in a document shows the page count and anything unfixed before the print dialog opens.

## Capabilities and Constraints

- Catches: highlighted text, oversized body text, wide margins, stacked blank lines and trailing blank pages, hard page breaks, long lists of short bullets, oversized images, wordy and very long paragraphs, wide paragraph indents.
- One Google permission (`documents`); nothing is sent to SparePage or any AI service. Google has verified the sign-in.
- The website is static HTML, CSS and TypeScript (Vite, Tailwind), hosted at sparepage.app.
- Page counts on the Word tool are estimates.

## Brand Commitments

- Name: SparePage. The wordmark is set in TAN Nimbus and is used on the site as traced SVG.
- Voice: plain, short sentences; says what it does and what it does not do.
- The homepage follows the approved 1366px mockup (`SparePage Landing page(1).png`) and its scroll-sequence design.

## Evidence on Hand

- Chrome Web Store listing: https://chromewebstore.google.com/detail/sparepage-eco-formatting/ckpmdoeegcphjabkldemolclppipjkan
- Source: https://github.com/ibcsprojects/SparePage
- No testimonials, user counts or measured savings figures exist yet; do not invent them.

## Product Principles

- The person stays in control: nothing changes until they accept it.
- Their documents stay with them: no server, no tracking, no AI.
- Show the saving: every fix says what it saves.
- Plain language over jargon, for every audience from students to offices.

## Accessibility & Inclusion

No formal standard is required; keep the site sensibly accessible (keyboard use, readable contrast, real text over images).
