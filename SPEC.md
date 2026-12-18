# rislang.com specification

What the site generator promises, as numbered clauses. Each `spec N.M`
block at the end of site.ri proves one.

## 1. Pages
* 1.1 The home page shows the ris-bench, Campfire and Goose evaluation
  tables.
* 1.2 Code samples keep `->` as typed: the highlighter escapes it, and the
  stylesheet turns font ligatures off so it is not drawn as an arrow.
* 1.3 Every page shows the ris version in `ris-version`, linked to its
  release; deploy/build sets it to the latest GitHub release.
