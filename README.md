# RebHOI project website

**Reconstructing Bimanual Hand-Object Interaction from Monocular Video**

A static academic project page for GitHub Pages. Open `index.html` directly, or preview locally:

```sh
python -m http.server 8765
```

Then visit <http://localhost:8765>.

## Media

The abstract, teaser, main pipeline, and videos come from the supplied desktop `RebHOI` folder. The original PDFs are available in `static/documents/HOT3D_Teaser.pdf` and `static/documents/ManiFromVideo_pipeline.pdf`. The pipeline is displayed after the abstract with a link to the full-resolution PDF.

The website displays 29 of the 33 imported MP4 files, grouped by their source folders:

| Source folder | Website section | Videos |
| --- | --- | ---: |
| `Two-hand` | Bimanual Interaction | 8 |
| `One-hand` | Single-Hand Interaction | 5 |
| `itw` | In the wild videos reconstruction | 4 |
| `Comapre` | Method Comparisons | 5 |
| `object-pose` | Object Pose Comparisons | 5 |
| `In-depth` | In-depth Views | 2 |

The page excludes Two-hand sequence 2289, One-hand sequence GPMF12, and the combined overview from each comparison category. Their original media files remain in the repository.

`Comapre` preserves the original folder spelling. Auxiliary rendering folders without videos are not imported. Video files remain unchanged; JPEG posters are extracted from each video. `static/videos/catalog.json` records the original sizes, dimensions, durations, and poster paths.

Each category has its own horizontal video carousel with previous/next controls, pagination dots, a position counter, touch swiping, and keyboard navigation. Controls wrap from the last video to the first. Switching slides pauses playback. Native horizontal scrolling remains available without JavaScript. Videos use the browser's native controls, including fullscreen, with no extra captions or fullscreen buttons. Only the active video near the viewport preloads metadata so its native controls are ready before playback; other videos use `preload="none"`. Starting one pauses other videos. Layouts adapt to mobile screens and respect reduced-motion preferences. Update the relevant section in `index.html` and its catalog entry when adding a video.

## Upload size report

All 33 imported videos are below GitHub's 100 MiB Git push limit. Eight exceed the 25 MiB browser-upload limit; the four new ITW videos are all below 7 MiB. Use Git to upload this website; the source ZIP files are not included in the repository. See [VIDEO_UPLOAD_REPORT.md](VIDEO_UPLOAD_REPORT.md) for exact sizes, the full file list, and official GitHub references.

The old paper links and pipeline illustration are no longer displayed because they belong to the previous project content. Existing author names and affiliations are retained pending an updated author list. Legacy media files remain in the repository but are not used by the new page.

## Website template license

Adapted from the [Nerfies website template](https://github.com/nerfies/nerfies.github.io), licensed under [Creative Commons Attribution-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/).
