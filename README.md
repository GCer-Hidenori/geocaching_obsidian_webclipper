# Geocaching Cache Notes for Obsidian

A single English template and optional Bases map for the official [Obsidian Web Clipper](https://obsidian.md/clipper). It creates a Markdown note for an individual cache listing, with structured properties and space for personal puzzle-solving and field notes. No custom Obsidian plugin, Python, AI, or external server is required.

**Preview (v0.6.0).** This unofficial project is a local template for deliberate, user-initiated clipping of a page already open in the browser. It does not include a crawler, backend, or actual cache data. All examples and automated test fixtures are fictional.

## Installation

1. Install Obsidian and the official Web Clipper extension. On Android use Firefox; on iOS use Safari. Desktop browsers are also supported by Web Clipper.
2. Download [geocaching-clipper.json](geocaching-clipper.json).
3. Open Web Clipper settings, select a template, and choose **Import**. Select the JSON file. On Android, see the detailed portrait and landscape instructions below.
4. Open an individual cache listing that your account is allowed to view, select the Geocaching Cache Notes template, and review the preview.
5. Save to your selected vault. The default folder is `Geocaching/`; the note name is `GC code_Cache name.md`. You can configure the folder in the template settings.

The filename removes filesystem- and Obsidian-reserved characters, collapses redundant whitespace, and removes trailing periods/spaces. The title is limited to 220 UTF-8 bytes without splitting Unicode code points, and the GC code portion to 16 ASCII characters; the generated filename including `.md` is therefore at most 240 bytes. The original title remains in `name`. If the cleaned title is empty, only the GC code is used. This cap does not guarantee that a long vault directory path, custom filename, or duplicate suffix will fit every filesystem.

Do not clip the same cache twice without checking for an existing note. The template creates a new note; it does not merge or update existing notes.

### Importing the template on Android (Firefox)

The following steps were confirmed on Android with Firefox and Web Clipper 1.8.5. The **Import** command is available from a template editor, not from the general settings page. Its location depends on the screen orientation. The iOS interface may differ.

#### Portrait orientation

1. Open Web Clipper settings and tap the hamburger menu (☰) in the upper right.
2. If you are updating an existing installation, locate **Geocaching Cache Notes** in the template list. Tap its name to reveal the trash icon, then tap that icon to remove the old template. Export it first if you want to keep any custom settings. For a first-time installation, skip this step.
3. Select **Default**. You are not editing or replacing the default template: selecting it simply opens the template editor, where the import command is available.
4. In the template editor, tap **More** in the upper right, then **Import**. If the button is partly off-screen, use landscape orientation instead.
5. In the import dialog, select the downloaded [geocaching-clipper.json](geocaching-clipper.json) using the file area. Alternatively, paste the complete JSON into the text box. Tap **Import** if prompted.
6. Open the template list again and confirm that **Geocaching Cache Notes** has been added. Leave **Default** unchanged.

#### Landscape orientation

On the tested Android device, **Default** was not visible in the left sidebar when settings were opened in landscape orientation.

1. If updating an existing installation, remove the old **Geocaching Cache Notes** template first (use the portrait instructions above if it is not visible).
2. Tap **New template** in the left sidebar to open the template editor.
3. Tap **Import** at the top of the editor, then select the JSON file or paste its contents as in the portrait instructions.
4. After importing, confirm that **Geocaching Cache Notes** appears in the template list.
5. The temporary **New template** created in step 2 is no longer needed. Tap its entry in the left sidebar to reveal the trash icon, then delete it. Scroll the sidebar if necessary. Be careful not to delete the imported **Geocaching Cache Notes** or the original **Default** template.

Deleting a Web Clipper template removes the template configuration, not the previously clipped notes in your vault. After importing, check your preferred vault and destination folder before clipping a cache.

## Properties

| Key | Source / meaning |
| --- | --- |
| found_date | Your find date |
| solved_date | Date you solved the puzzle |
| gc_code | Listing code |
| name | Cache title |
| cache_type | English cache type (e.g. Mystery Cache, Traditional Cache) |
| difficulty | Difficulty rating (1–5, numeric) |
| terrain | Terrain rating (1–5, numeric) |
| size | English container size |
| owner | Listing owner |
| memo | Your short memo |
| final_coordinates | Actual coordinates, manually confirmed |
| country | Country as shown by the site |
| region | Region list, excluding country |
| url | Listing URL |
| posted_coordinates | Original listing coordinates, **not** corrected coordinates |
| certitude_url | Linked Certitude checker, if present |
| solve_started_date | Date you started solving |
| location | Optional decimal latitude,longitude for map tools; manually confirmed |

The description is saved in the body as Markdown, not in the properties. The output includes headings for puzzle-solving notes, field notes, and a found-log draft. Image references may point to remote URLs; offline availability depends on your Web Clipper / Obsidian image settings. Complex HTML tables and math may need manual adjustment.

The cache type is mapped from the numeric type ID, with a fallback to the type icon in page metadata. Unrecognized or missing IDs produce `Unknown cache type`. The mapping is cross-checked against [official cache type names](https://www.geocaching.com/about/cache_types.aspx) and the [c:geo numeric identifiers](https://github.com/cgeo/cgeo/blob/master/main/src/main/java/cgeo/geocaching/enumerations/CacheType.java).

Difficulty and terrain use the rating icon paths (including half-star values); size uses the container icon path. This avoids dependence on translated labels. Missing or unrecognized icons produce empty properties. The current selectors were verified against one supplied page; other listing layouts need mobile testing.

The original coordinates are extracted from the page's original-coordinate record when available. In the absence of a verified original, the template displays an extraction failure rather than confusing corrected and posted coordinates. Location parsing currently recognizes English and Japanese prefixes and assumes the country is the last comma-separated component. Other site languages and unusual names are not yet verified. Descriptions and place names are not translated.

## Automatic coordinate conversion and map (v0.6.0)

1. Enable the core **Bases** plugin in Obsidian 1.10 or later.
2. Install and enable the official **Maps** community plugin (see [Obsidian Map view](https://obsidian.md/help/bases/views/map)).
3. Copy [Geocaching.base](Geocaching.base) into your vault, e.g. the `Geocaching/` folder, and open it.
4. Select **Cache map**. The marker coordinates should already be set to the calculated **Map coordinates** property. If they are not, select it in the view's marker settings.
5. After solving a cache, enter the usual Geocaching coordinates in the **final_coordinates** text property. Do not manually calculate or edit **location**.

The map chooses the first nonempty value in this order: final_coordinates (or legacy 最終座標), location (legacy decimal coordinates), posted_coordinates (or legacy 公開座標). A malformed chosen value is not silently replaced with a different location: it is excluded from the map and listed in **Coordinate issues**. The source is visible in the coordinate status column. Both standard degrees/decimal minutes (e.g. `N 10° 12.345 E 020° 30.000`) and signed decimal degrees (e.g. `10.20575, 20.5`) are accepted. For DDM, the hemisphere comes first; degree and minute symbols are optional. Latitude and longitude and minutes are range-checked.

### Cache states and planning
| State | Meaning |
| --- | --- |
| Not found | Not found and not yet confirmed ready |
| Unsolved | Unfound Mystery Cache, with no solution date or confirmed final coordinates |
| Ready | Unfound cache with valid explicit final coordinates, or a Traditional Cache with valid selected posted coordinates |
| Found | A find date has been entered |

**Ready to find** (table and map) groups confirmed destinations across cache types. Traditional caches can qualify immediately from their published coordinates. For mysteries, multis, and Wherigos, enter the confirmed final in final_coordinates (or legacy 最終座標). A solve date or legacy location alone is not proof of a final destination. A solved mystery without valid final coordinates remains in **Solved / not found** but has state Not found and is excluded from both destination maps. A malformed final is not replaced with posted coordinates. The general Cache map may still show posted or legacy locations; check the coordinate source.

The base has eleven views: All caches, Unsolved mysteries, Solved / not found, Ready to find, Found, Cache map, Unsolved mysteries map, Solved / not found map, Ready to find map, Found map, Coordinate issues. The solved map requires a confirmed final and excludes traditional caches. Found is green, ready orange, unresolved mystery blue, other not-found cache gray. The base includes any Markdown note with a gc_code. Legacy Japanese find and solve dates are recognized, but old notes without cache_type cannot be reliably classified as mysteries. Use final_coordinates to override an outdated location. Status describes the local notes, not current listing availability.

Calculated values live only inside Bases; they do not write back to frontmatter. The Web Clipper JSON is unchanged from v0.4.0 and does not need reimporting. The Base uses the documented formula syntax and map options; its formulas have automated adapter tests, but actual Obsidian/Bases/Maps mobile execution still needs a smoke test. The Maps plugin may download external map tiles; review its settings if this matters for privacy.

Compatibility fix in v0.5.2: coordinate formulas no longer require the `upper()` function, which was unavailable on an actual Android Obsidian installation. Both uppercase and lowercase hemisphere letters remain supported. The fix still needs a mobile retest.

## Development

Requires Node.js 22+ **only for developers**, not for users.

```sh
npm ci
npm test
```

The tests use pinned versions of Knap (Web Clipper's template engine), Defuddle (Markdown conversion), and LinkeDOM, with synthetic local HTML. The selector resolver emulates the extension's documented behavior; these are not end-to-end browser tests. Tests do not contact Geocaching.com. Never commit real authenticated HTML, tokens, personal coordinates, or puzzle solutions.

A GitHub Actions workflow tests pushes and pull requests and releases the JSON and Base files only on a version tag after tests pass. The Base tests evaluate the shipped formulas through a limited JavaScript test adapter, not Obsidian itself. Complete mobile smoke testing before pushing release tags. Site changes are not monitored automatically at present. Update selectors from authorized, sanitized examples and extend regressions before release.

### Existing Japanese notes

Migrate property names once if needed; do not mix two property schemas in one vault. See [Japanese README](README.ja.md). The project maintains one template.

### License

MIT (template, Base, and original test code). This license does not cover third-party cache listings, images, trademarks, or external dependencies. No affiliation with or endorsement by Geocaching HQ or Obsidian is implied.
