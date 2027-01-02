# Geocaching Cache Notes for Obsidian

A template for saving Geocaching.com cache listings as Markdown notes with the official [Obsidian Web Clipper](https://obsidian.md/clipper). It also includes an optional table and map for managing caches, solving puzzles, and planning your searches.

## Installation

1. Install Obsidian and the official Web Clipper extension. On Android use Firefox; on iOS use Safari. Desktop browsers are also supported by Web Clipper.
2. Download [geocaching-clipper.json](geocaching-clipper.json).
3. Open Web Clipper settings, select a template, and choose **Import**. Select the JSON file. On Android, see the detailed portrait and landscape instructions below.
4. Open an individual cache listing that your account is allowed to view, select the Geocaching Cache Notes template, and review the preview.
5. Save to your selected vault. The default folder is `Geocaching/cache/`; the note name is `GC code_Cache name.md`. You can configure the folder in the template settings.

Characters that cannot be used in filenames are removed, and long cache names are shortened. The original title is retained in `name`.

**Clipping the same cache again:** The existing note is not overwritten or updated; a separate note is created. If a note with the same filename already exists in the destination folder, Obsidian saves the new note using a unique filename. The new note does not inherit your personal notes, solve date, or final coordinates from the old note. Both notes have the same GC code and can appear as duplicates in Bases. Search for the GC code before clipping again. To update an existing note, copy the information you need into it manually.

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

## Frontmatter (properties)

Web Clipper fills the automatic properties from the cache listing. Manual properties are initially empty; fill them in when needed.

| Property | Meaning | Input |
| --- | --- | --- |
| `found_date` | Find date | **Manual** |
| `solved_date` | Date you solved the puzzle | **Manual** |
| `gc_code` | GC code | Automatic |
| `name` | Cache title | Automatic |
| `cache_type` | Cache type | Automatic |
| `difficulty` | Difficulty (D) | Automatic |
| `terrain` | Terrain (T) | Automatic |
| `size` | Container size | Automatic |
| `owner` | Cache owner | Automatic |
| `memo` | Personal memo | **Manual** |
| `final_coordinates` | Confirmed final coordinates | **Manual** |
| `country` | Country | Automatic |
| `region` | Regions (list) | Automatic |
| `url` | Cache listing URL | Automatic |
| `posted_coordinates` | Original posted coordinates (not corrected coordinates) | Automatic |
| `certitude_url` | Certitude URL (if present) | Automatic |
| `solve_started_date` | Date you started solving the puzzle | **Manual** |

The cache description is saved in the note body, along with space for puzzle-solving notes, field notes, and a found-log draft. Whether images are saved locally depends on your Web Clipper and Obsidian settings. Check complex tables and math after clipping.

## Automatic coordinate conversion and map

1. Enable the core **Bases** plugin in Obsidian 1.10 or later.
2. Install and enable the official **Maps** community plugin (see [Obsidian Map view](https://obsidian.md/help/bases/views/map)).
3. Copy [Geocaching.base](Geocaching.base) into your vault, e.g. the `Geocaching/` folder, and open it.
4. Select **Cache map**. The marker coordinates should already be set to the calculated **Map coordinates** property. If they are not, select it in the view's marker settings.
5. After solving a cache, enter the usual Geocaching coordinates in the **final_coordinates** text property. Bases automatically converts the coordinates to the decimal latitude and longitude used by Maps. You do not need to create or enter a `location` property.

The map uses `final_coordinates` when available; otherwise it uses `posted_coordinates`. No manual coordinate conversion is needed. If an existing note already has a `location` property, it is still supported as a fallback between these two fields. A malformed chosen value is not silently replaced with a different location: it is excluded from the map and listed in **Coordinate issues**. The source is visible in the coordinate status column. Both standard degrees/decimal minutes (e.g. `N 10° 12.345 E 020° 30.000`) and signed decimal degrees (e.g. `10.20575, 20.5`) are accepted. For DDM, the hemisphere comes first; degree and minute symbols are optional. Latitude and longitude and minutes are range-checked.

### Cache states and planning
| State | Meaning |
| --- | --- |
| Not found | Not found and not yet confirmed ready |
| Unsolved | Unfound Mystery Cache, with no solution date or confirmed final coordinates |
| Ready | Unfound cache with valid explicit final coordinates, or a Traditional Cache with valid selected posted coordinates |
| Found | A find date has been entered |

**Ready to find** (table and map) groups confirmed destinations across cache types. Traditional caches can qualify immediately from their published coordinates. For mysteries, multis, and Wherigos, enter the confirmed final in final_coordinates. A solve date alone is not proof of a final destination. A solved mystery without valid final coordinates remains in **Solved / not found** but has state Not found and is excluded from both destination maps. A malformed final is not replaced with posted coordinates. The general Cache map may still show posted coordinates; check the coordinate source.

The base has eleven views: All caches, Unsolved mysteries, Solved / not found, Ready to find, Found, Cache map, Unsolved mysteries map, Solved / not found map, Ready to find map, Found map, Coordinate issues. The solved map requires a confirmed final and excludes traditional caches. Found is green, ready orange, unresolved mystery blue, other not-found cache gray. The base includes any Markdown note with a gc_code. Status describes the local notes, not current listing availability.

Calculated values live only inside Bases; they do not write back to frontmatter. The Base uses the documented formula syntax and map options; its formulas have automated adapter tests, but actual Obsidian/Bases/Maps mobile execution still needs a smoke test. The Maps plugin may download external map tiles; review its settings if this matters for privacy.

Compatibility fix in v0.5.2: coordinate formulas no longer require the `upper()` function, which was unavailable on an actual Android Obsidian installation. Both uppercase and lowercase hemisphere letters remain supported. The fix still needs a mobile retest.

## Development

Requires Node.js 22+ **only for developers**, not for users.

```sh
npm ci
npm test
```

The tests use pinned versions of Knap (Web Clipper's template engine), Defuddle (Markdown conversion), and LinkeDOM, with synthetic local HTML. The selector resolver emulates the extension's documented behavior; these are not end-to-end browser tests. Tests do not contact Geocaching.com. Never commit real authenticated HTML, tokens, personal coordinates, or puzzle solutions.

A GitHub Actions workflow tests pushes and pull requests and releases the JSON and Base files only on a version tag after tests pass. The Base tests evaluate the shipped formulas through a limited JavaScript test adapter, not Obsidian itself. Complete mobile smoke testing before pushing release tags. Site changes are not monitored automatically at present. Update selectors from authorized, sanitized examples and extend regressions before release.

### License

MIT (template, Base, and original test code). This license does not cover third-party cache listings, images, trademarks, or external dependencies. No affiliation with or endorsement by Geocaching HQ or Obsidian is implied.
