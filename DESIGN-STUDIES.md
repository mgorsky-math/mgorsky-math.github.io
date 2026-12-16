# Website design studies

Three complete, local alternatives share the existing profile and activities content.
The default website now uses Signal, without the comparison toolbar. The public
navigation uses `/` and `/activities`. Commit `2240854` preserves the earlier
homepage and all design studies before Signal became the default.

Open `outputs/design-previews/index.html` for the comparison gallery, or visit
`/designs` when running the development server. Each design has a matching
activities page. The comparison bar keeps the current page when switching designs.

| Direction | Design decisions |
| --- | --- |
| Chalk | Charcoal ground, chalk-white serif type, blue links, orange rules, loose graph geometry and a slightly rotated photograph. Closest to the talk slides. |
| Folio | White paper, editorial serif typography, numbered margins, thin rules and a larger photograph. Darker versions of the talk colours keep text legible on white. |
| Signal | Oversized sans-serif type, charcoal opening and contact/footer sections, blue dividing bands, orange photograph edge and white publication index. Full uncropped portraits and stronger secondary text. |

The sampled slide colours include charcoal `#302f30`, white `#fcfcfc`,
blue `#58b1ff` and orange `#f59a23`. Pink and green complete the annotation palette.
Chalk and Folio use an original decorative graph schematic, not a mathematical claim.
Signal uses a subdued circuit layout behind the left of the introduction, converted
directly from `KAIST Talk Resources/Figures/chip-perspective.pdf` with pdftocairo.
An almost opaque charcoal gradient follows the introductory text with feathered
edges, keeping the circuit clearer outside the reading area. It adapts to the
text block's height and width rather than assuming fixed desktop coordinates.
The dark closing section uses the complementary `chip-title.pdf` drawing from
the same talk resources, aligned to the right behind solid charcoal contact boxes.
Publications begins with a thin 2px orange rule. The space above its heading is
halved (59px top padding on desktop, 32.5px on mobile); the preceding photograph's
bottom margin is also halved to 40px.
Signal has no background graph or research-card numbering. Both portrait images
use `object-fit: contain` in their original landscape proportions, including on
narrow screens. The circuit image is decorative and does not affect layout.
The original photographs and credits are retained, including the alternate portrait.
No biographical or publication updates have been assumed.

## Rebuild the directly openable previews

```sh
GITHUB_PAGES_BUILD=1 pnpm exec next build --webpack
node scripts/make-design-previews.mjs
node scripts/make-design-review.mjs
```

The previews contain embedded CSS, fonts and photographs; no server is required.
Navigation between previews is local. External research links still point to their
original destinations. The CV link uses the existing PDF in `public`.
Generated previews stay under the repository's ignored `outputs` directory.
`outputs/design-review/website-designs.html` embeds all nine pages and intercepts
navigation inside the comparison file. It opens directly on Signal.

## Validation

Static export, TypeScript and the existing static-export tests pass. The main text
and links in all six alternative pages were compared with the default pages and
match apart from Signal's intentionally removed research numbers. ESLint reports only the three existing plain-image warnings in the shared
profile. Responsive rules cover narrow screens, including all four navigation
links and publication venues.

Rendered visual inspection remains pending: browser policy blocks local file URLs,
and the command sandbox blocks binding a local HTTP server. The webpack build works
within this sandbox; Turbopack attempts to bind an internal port and is blocked.

Everything is local. Nothing has been pushed or published.
