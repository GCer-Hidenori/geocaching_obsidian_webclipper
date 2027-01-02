# Geocaching Cache Notes for Obsidian

English | [日本語](README.ja.md)

A template for saving Geocaching.com cache listings as Markdown notes with the official [Obsidian Web Clipper](https://obsidian.md/clipper). It also includes an optional table and map for managing caches, solving puzzles, and planning your searches.

## Getting started

Obsidian is an app for storing and organizing notes on your device. It saves notes as Markdown text files. Web Clipper is a browser extension that saves the page you are viewing to Obsidian. With this template, you can keep cache information, puzzle-solving notes, and search records together.

For tables and maps, follow steps 1–10 in order. If you only want to save cache notes, skip steps 3, 4, 8 and 10.

### 1. Install Obsidian

Install the latest version from the [official Obsidian download page](https://obsidian.md/download) (Obsidian 1.10 or later for maps).

### 2. Create a vault

1. Open Obsidian and **create a new vault**. A vault is a folder containing your notes. For example, name it `MyNotes`. If you already have a vault, you can use it instead.
2. On Android, choose a location accessible in your file manager (e.g. inside Documents). On iPhone/iPad, choose local storage or iCloud Drive in Obsidian. Remember the vault's location so you can put the map file there later.

[Official guide to creating a vault](https://obsidian.md/help/vault).

### 3. Enable Bases (for tables and maps)

Bases is a built-in Obsidian core plugin for displaying note properties in tables and other views. No separate installation is needed.

1. In Obsidian, open **Settings → Core plugins**.
2. Find **Bases** and turn it on if it is disabled.
3. Confirm that it is enabled.

### 4. Install and enable Maps (for maps)

Maps is an official Obsidian community plugin that adds map views to Bases. It must be installed separately.

1. Open **Settings → Community plugins**.
2. If Restricted mode is on, select **Turn on community plugins** to disable it.
3. Select **Browse** and search for [Maps](https://community.obsidian.md/plugins/maps).
4. Choose the plugin by **Obsidian**. This is not the separate “Map View” plugin.
5. Select **Install**, then **Enable** once the installation finishes.
6. Verify that Maps is enabled in the list of installed plugins.

[Official Maps help](https://obsidian.md/help/bases/views/map).

### 5. Install Web Clipper

1. Install the [official Web Clipper](https://obsidian.md/clipper) in the browser you use for Geocaching.com. On Android use [Firefox](https://addons.mozilla.org/firefox/addon/web-clipper-obsidian/); on iPhone/iPad use Safari. On desktop, Chrome, Firefox, Safari and Edge are among the supported browsers.
2. Open **Obsidian Web Clipper** from your browser's extensions menu, then open its settings using the gear icon. In Firefox on Android, open the browser menu (⋮), then Extensions.

### 6. Set the Web Clipper destination

In Web Clipper's general settings, add your vault under **Vaults**. Enter the exact vault name (e.g. `MyNotes`), not the folder path.

The next step imports a template with the destination folder `Geocaching/cache` already configured inside your vault. You do not need to specify that folder here.

### 7. Import this template

1. [Download geocaching-clipper.json](https://github.com/GCer-Hidenori/geocaching_obsidian_webclipper/raw/refs/heads/main/geocaching-clipper.json). If your browser displays JSON as text, long-press the link to save the file, or use the download button on the [file page](geocaching-clipper.json).
2. Open a template editor in Web Clipper settings, select **Import**, and choose the downloaded JSON file. On Android, follow the portrait or landscape instructions immediately below.
3. Confirm that **Geocaching Cache Notes** appears in the template list.

#### Importing the template on Android (Firefox)

The following steps were confirmed on Android with Firefox and Web Clipper 1.8.5. The **Import** command is available from a template editor, not from the general settings page. Its location depends on the screen orientation. The iOS interface may differ.

##### Portrait orientation

1. Open Web Clipper settings and tap the hamburger menu (☰) in the upper right.
2. If you are updating an existing installation, locate **Geocaching Cache Notes** in the template list. Tap its name to reveal the trash icon, then tap that icon to remove the old template. Export it first if you want to keep any custom settings. For a first-time installation, skip this step.
3. Select **Default**. You are not editing or replacing the default template: selecting it simply opens the template editor, where the import command is available.
4. In the template editor, tap **More** in the upper right, then **Import**. If the button is partly off-screen, use landscape orientation instead.
5. In the import dialog, select the downloaded [geocaching-clipper.json](geocaching-clipper.json) using the file area. Alternatively, paste the complete JSON into the text box. Tap **Import** if prompted.
6. Open the template list again and confirm that **Geocaching Cache Notes** has been added. Leave **Default** unchanged.

##### Landscape orientation

On the tested Android device, **Default** was not visible in the left sidebar when settings were opened in landscape orientation.

1. If updating an existing installation, remove the old **Geocaching Cache Notes** template first (use the portrait instructions above if it is not visible).
2. Tap **New template** in the left sidebar to open the template editor.
3. Tap **Import** at the top of the editor, then select the JSON file or paste its contents as in the portrait instructions.
4. After importing, confirm that **Geocaching Cache Notes** appears in the template list.
5. The temporary **New template** created in step 2 is no longer needed. Tap its entry in the left sidebar to reveal the trash icon, then delete it. Scroll the sidebar if necessary. Be careful not to delete the imported **Geocaching Cache Notes** or the original **Default** template.

Deleting a Web Clipper template removes the template configuration, not the previously clipped notes in your vault. After importing, check your preferred vault and destination folder before clipping a cache.

### 8. Put the table and map file in your vault

1. [Download Geocaching.base](https://github.com/GCer-Hidenori/geocaching_obsidian_webclipper/raw/refs/heads/main/Geocaching.base) (or use the download button on the [file page](Geocaching.base)).
2. In your device's file manager, open the vault created in step 2. Create a `Geocaching` folder inside it if one does not already exist.
3. Copy the downloaded file into the `Geocaching/` folder. Keep the `.base` extension.
4. Verify that `Geocaching/Geocaching.base` appears in Obsidian's file list. It is normal for the table to be empty before you save your first cache.

### 9. Save your first cache

1. Sign in to Geocaching.com in the browser where Web Clipper is installed, then open an individual cache listing. For your first test, choose a Traditional Cache with visible posted coordinates.
2. Open Web Clipper. Make sure **Geocaching Cache Notes** is selected; switch templates if necessary.
3. Check the GC code, title, and original posted coordinates in the preview. Select the vault from step 2 and click **Add to Obsidian**. Allow your browser to open Obsidian if prompted.
4. In Obsidian, open the file list in the left sidebar, then open the new note in `Geocaching/cache/`. You should see the cache properties at the top and the description in the note body.

The default destination is `Geocaching/cache/` inside your vault, and the filename is `GC code_Cache name.md`. You can change the destination in the template settings.

Characters that cannot be used in filenames are removed, and long cache names are shortened. The original title is retained in `name`.

**Clipping the same cache again:** The existing note is not overwritten or updated; a separate note is created. If a note with the same filename already exists in the destination folder, Obsidian saves the new note using a unique filename. The new note does not inherit your personal notes, solve date, or final coordinates from the old note. Both notes have the same GC code and can appear as duplicates in Bases. Search for the GC code before clipping again. To update an existing note, copy the information you need into it manually.

### 10. Check the table and map

1. Open `Geocaching/Geocaching.base` in Obsidian's file list.
2. Verify that the cache you saved in step 9 appears in **All caches**.
3. Use the view switcher to select **Cache map**. If your cache appears on the map, setup is complete. Marker coordinates are already configured to use the calculated **Map coordinates (calculated)** property.

Example folder layout for the MyNotes vault:

```text
MyNotes/                  ← vault
└── Geocaching/
    ├── Geocaching.base   ← table and map
    └── cache/            ← notes saved with Web Clipper
```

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

### Record a solution or find

Open the saved note and edit the properties at the top. When you solve a mystery, enter the solution date in `solved_date` and the confirmed final coordinates in `final_coordinates` using the usual Geocaching format. After finding the cache, enter the find date in `found_date`. Tables and maps update automatically. You do not need to create or enter a `location` property or convert coordinates manually.

The map uses `final_coordinates` when available; otherwise it uses `posted_coordinates`. No manual coordinate conversion is needed. A malformed chosen value is not silently replaced with a different location: it is excluded from the map and listed in **Coordinate issues**. The source is visible in the coordinate status column. Both standard degrees/decimal minutes (e.g. `N 10° 12.345 E 020° 30.000`) and signed decimal degrees (e.g. `10.20575, 20.5`) are accepted. For DDM, the hemisphere comes first; degree and minute symbols are optional. Latitude and longitude and minutes are range-checked.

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

## Troubleshooting

- **No note in Obsidian:** Check the exact vault name and destination folder in Web Clipper. [Official troubleshooting guide](https://obsidian.md/help/web-clipper/troubleshoot).
- **Cache information missing:** Open an individual listing and check that Geocaching Cache Notes is selected. If the filename begins with `CHECK_GC_CODE`, check the GC code and correct the property and filename.
- **Country/region looks wrong:** Japanese and English location labels are supported. Other page languages may leave extra words in the location fields; correct the properties if needed.
- **Nothing in a table or map:** Make sure Bases is enabled, then check that the note has a `gc_code` in All caches. If it is absent from the map, check Coordinate issues and make sure Maps is enabled. Unsolved mysteries map lists Mystery Caches only.
- **Properties are hidden:** Enable properties in the document in Obsidian's settings. Optionally enable the inline title in Appearance settings to display the filename above the note.

## Development

Requires Node.js 22.12+ (CI uses Node.js 24) **only for developers**, not for users.

```sh
npm ci
npm test
```

The tests use pinned versions of Knap (Web Clipper's template engine), Defuddle (Markdown conversion), and LinkeDOM, with synthetic local HTML. The selector resolver emulates the extension's documented behavior; these are not end-to-end browser tests. Tests do not contact Geocaching.com. The test-only htmlparser2 override is pinned to 11.0.0 to address a transitive vulnerability; remove it when LinkeDOM supports a patched version directly. Never commit real authenticated HTML, tokens, personal coordinates, or puzzle solutions.

A GitHub Actions workflow tests pushes and pull requests and releases the JSON and Base files only on a version tag after tests pass. The Base tests evaluate the shipped formulas through a limited JavaScript test adapter, not Obsidian itself. Complete mobile smoke testing before pushing release tags. Site changes are not monitored automatically at present. Update selectors from authorized, sanitized examples and extend regressions before release.

### License

[MIT](LICENSE) (template, Base, and original test code). This license does not cover third-party cache listings, images, trademarks, or external dependencies. No affiliation with or endorsement by Geocaching HQ or Obsidian is implied.
