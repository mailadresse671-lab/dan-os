# CLAUDE.md — AI Assistant Guide for dan-os

## Repository Overview

**dan-os** is a personal music production repository managed by DaN (mailadresse671@gmail.com). It is a **creative project repository**, not a software development project. There is no application code, build system, test suite, or package manager.

The repository tracks music project assets including:
- Concept and ideation documents
- Song lyrics (written in German)
- Audio files (`.mp3`)
- PDF documents (sheet music, summaries, titles)
- Project metadata (JSON)

---

## Repository Structure

```
dan-os/
├── Blaugruenes_Meer/          # Completed/archival music project
│   ├── *.pdf                  # Project documentation, summaries, title sheets
│   └── Test/
│       ├── 1./                # Version 1 audio and title PDFs
│       └── 2/                 # Version 2 audio and PDFs
├── projects/                  # Active music projects
│   ├── project-*.json         # Project metadata files (one per project)
│   └── <PROJECT_NAME>/        # Project directory (named after project title)
│       ├── 01_Ideen/          # Station 1: Ideas and inspiration
│       ├── 02_Skizzen/        # Station 2: Sketches and lyrics drafts
│       ├── 03_Beats_Prod/     # Station 3: Beats and production (planned)
│       ├── 04_Vocals/         # Station 4: Vocals and recording (planned)
│       ├── 05_Mix/            # Station 5: Mix and preview (planned)
│       ├── 06_Mastering/      # Station 6: Mastering final (planned)
│       ├── 07_Cover/          # Station 7: Cover artwork (planned)
│       ├── 08_Promo_TikTok/   # Station 8: Promo and TikTok (planned)
│       └── 09_Video/          # Station 9: Video and promo (planned)
└── index/                     # General index/placeholder directory
    └── placeholder.txt
```

### Current Active Projects

| Project | Status | BPM | Key | Theme |
|---|---|---|---|---|
| TEST (Aufstieg) | In Production | 140 | C Major | Ascent/Rising — Christian-style, driving, euphoric, hard |

### Archived/Reference Projects

| Project | Notes |
|---|---|
| Blaugruenes_Meer | Multiple audio versions, PDF documentation, 16-Winter variation |

---

## Production Workflow (Station Model)

Each music project follows a 9-station production pipeline. File organization within a project reflects which station that asset belongs to:

1. **01_IDEE_UND_INSPIRATION** — Initial concept, mood boards, reference tracks, style notes
2. **02_TEXTE_UND_LYRICS** — Lyrics, phrasing, structure drafts (in German)
3. **03_BEATS_UND_PRODUCTION** — Beat files, DAW project files
4. **04_VOCALS_UND_RECORDING** — Vocal recordings, takes
5. **05_MIX_UND_PREVIEW** — Mix versions, preview exports
6. **06_MASTERING_FINAL** — Final mastered versions
7. **07_COVER_ARTWORK** — Album and single artwork
8. **08_PROMO_UND_TIKTOK** — Short-form promo content
9. **09_VIDEO_UND_PROMO** — Full video and promo assets

When creating files for a project, always place them in the appropriate station folder.

---

## File Conventions

### Project Metadata (JSON)

Each project has a JSON metadata file in `projects/`:

```json
{
  "id": "project-<timestamp>",
  "title": "<PROJECT_NAME>",
  "bpm": 140,
  "key": "C Major",
  "status": "In Production",
  "createdAt": <unix_timestamp_ms>,
  "folders": ["01_IDEE_UND_INSPIRATION", "02_TEXTE_UND_LYRICS", ...]
}
```

### Concept Files (`concept_*.txt`)

Plain text files documenting the artistic vision of a song. Typical structure:
- Project/theme header
- BPM, Style, Status
- Visualization/Vibe section
- Song structure with timestamps
- Notes on references

### Lyrics Files (`lyrics_*.txt`)

Plain text files with song text. Typical structure:
- Project header with BPM and phrasing notes
- Labeled sections: (VERSE 1), (PRE-CHORUS / BUILD), (DROP / HOOK), (VERSE 2), etc.
- Written in German

### Audio Files

Audio files follow naming conventions that include the project name and version. No strict file extension enforcement — files may appear both with and without extensions (e.g., `BLAUGRueNES_MEER_16_WINTER` and `BLAUGRueNES_MEER_16_WINTER.pdf` may coexist).

---

## Git Conventions

### Branch Naming

- `master` — Stable/main branch (may also appear as `main` on remote)
- `claude/<description>-<sessionId>` — AI assistant feature branches

### Commit Message Patterns

| Pattern | Usage |
|---|---|
| `Factory Sync: <file-path>` | Automated sync of binary/media files |
| `Sync project: <PROJECT_NAME>` | Syncing project metadata |
| `Add <description>` | Adding new content |
| `Create <filename> with <description>` | Creating a new file |
| `Delete <path>` | Removing files or directories |

### Key Notes

- **No `.gitignore`** — All files including large binary assets (audio, PDF) are tracked
- **Shallow clone** — The repository may be a shallow clone; some history may be unavailable
- **Remote** — Uses a local proxy git server at `127.0.0.1:63554`

---

## Language

Content in this repository is primarily written in **German**. When creating or editing concept files, lyrics, or project documentation, use German unless otherwise instructed.

---

## AI Assistant Guidelines

### What to do

- **Creating new project assets:** Place files in the correct station folder under `projects/<PROJECT_NAME>/`
- **Adding a new project:** Create a `project-<timestamp>.json` in `projects/` and the project directory with the standard 9-station folder structure
- **Editing lyrics or concepts:** Preserve existing formatting conventions (labeled sections, BPM/key headers, German language)
- **Committing changes:** Use descriptive commit messages matching the conventions above
- **Branch usage:** Work on `claude/<description>-<sessionId>` branches, never push directly to `master`/`main`

### What NOT to do

- Do not add code, build scripts, `package.json`, or software infrastructure — this is not a software project
- Do not create a `.gitignore` without explicit request, as all assets are intentionally tracked
- Do not rename or restructure existing station folders — the numbered prefix order matters
- Do not modify binary files (`.mp3`, `.pdf`) unless explicitly requested
- Do not add CI/CD workflows — there is no deployment pipeline

---

## Example: Creating a New Project

1. Create the metadata JSON in `projects/`:
   ```
   projects/project-<timestamp>.json
   ```
2. Create the project directory structure:
   ```
   projects/<TITLE>/01_Ideen/
   projects/<TITLE>/02_Skizzen/
   ... (all 9 stations)
   ```
3. Add initial concept file:
   ```
   projects/<TITLE>/01_Ideen/concept_<thema>.txt
   ```
4. Commit with message: `Sync project: <TITLE>`
