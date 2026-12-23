# RebHOI project website

**Reconstructing Bimanual Hand-Object Interaction from Monocular Video**

A static academic project page for GitHub Pages. Open `index.html` directly, or preview locally:

```sh
python -m http.server 8765
```

Then visit <http://localhost:8765>.

## Media

The abstract, teaser, main pipeline, and videos come from the supplied desktop `RebHOI` folder. The original PDFs are available in `static/documents/HOT3D_Teaser.pdf` and `static/documents/ManiFromVideo_pipeline.pdf`. The pipeline is displayed after the abstract with a link to the full-resolution PDF.

The website displays 26 of the 33 imported MP4 files, grouped by their source folders:

| Source folder | Website section | Videos |
| --- | --- | ---: |
| `Two-hand` + `One-hand` | Hand-Object Interaction | 11 |
| `itw` | In the wild videos reconstruction | 4 |
| `Comapre` | Method Comparisons | 4 |
| `object-pose` | Object Pose Comparisons | 5 |
| `In-depth` | In-depth Views | 2 |

The merged Hand-Object Interaction carousel contains six HOT3D bimanual clips followed by five HO3D single-hand clips. Each video has a dataset badge in its upper-left corner. The page excludes Two-hand sequences 1874, 2289, and 3275, One-hand sequence GPMF12, HOT3D 1874 from Method Comparisons, and the combined overview from each comparison category. Their original media files remain in the repository.

`Comapre` preserves the original folder spelling. Auxiliary rendering folders without videos are not imported. Video files remain unchanged; JPEG posters are extracted from each video. `static/videos/catalog.json` records the original sizes, dimensions, durations, and poster paths.

Each category shows one full-width video at a time, without neighboring previews or a video-count label beside the heading. Use the previous/next controls or pagination dots, swipe above the native control bar, or use the arrow keys while the carousel is focused. Navigation wraps at both ends, and a position counter remains below the player. Native horizontal scrolling remains available without JavaScript.

The selected video in the carousel nearest the viewport center automatically plays muted and loops. Only one video plays at a time; leaving the viewport or hiding the tab pauses playback. Manual pauses are respected until another slide is selected. Videos retain the browser's native controls, including fullscreen, with no extra captions or fullscreen buttons. If the browser blocks autoplay, the native play control remains available. Layouts adapt to mobile screens and scrolling respects reduced-motion preferences. Update the relevant section in `index.html` and its catalog entry when adding a video.

## Upload size report

All 33 imported videos are below GitHub's 100 MiB Git push limit. Eight exceed the 25 MiB browser-upload limit; the four new ITW videos are all below 7 MiB. Use Git to upload this website; the source ZIP files are not included in the repository. See [VIDEO_UPLOAD_REPORT.md](VIDEO_UPLOAD_REPORT.md) for exact sizes, the full file list, and official GitHub references.

The old paper links and pipeline illustration are no longer displayed because they belong to the previous project content. Existing author names and affiliations are retained pending an updated author list. Legacy media files remain in the repository but are not used by the new page.

## Website template license

Adapted from the [Nerfies website template](https://github.com/nerfies/nerfies.github.io), licensed under [Creative Commons Attribution-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/).
