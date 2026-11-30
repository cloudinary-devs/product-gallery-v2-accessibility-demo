# Product Gallery v2.1 beta demo

A live demo of Cloudinary's [Product Gallery widget](https://cloudinary.com/documentation/product_gallery) (version `2.1.0-beta.0`), with a control panel that changes the widget's configuration through its `update()` method.

It shows images, a captioned video with an audio-described version, a 360 spin set, and a 3D model in one gallery, and the accessibility features added in 2.1: keyboard support, screen reader and voice control support, captions and subtitles, audio description, translated labels, and rotate buttons.

## Run it

There's no build step. Serve the folder and open it:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. (Opening `index.html` directly from disk also works.)

## What's in the folder

| File | What it does |
|---|---|
| `index.html` | The page: the widget container, the control panel markup, and the two script tags. The library script is pinned to an exact version. |
| `demo.js` | Creates the gallery with `cloudinary.galleryWidget(...)`, builds the configuration from the control panel's state, and calls `update()` when a control changes. Also logs the widget's events. |
| `styles.css` | Styles for the control panel and event log, and a larger play button for the Cloudinary Video Player. |

## Where to start reading

* **The asset list** in `demo.js` (`mediaAssets`): images by public ID with `altText`, a video with `textTracks` (captions and subtitles) and `audioDescription`, a 360 spin set by tag, and a 3D model. The array order is the display order.
* **`options()`** in `demo.js`: the full configuration for display mode, carousel, zoom, theme, video, spin, 3D, accessibility, and viewport breakpoints.
* **The control handlers** at the end of `demo.js`: each control updates one value in `state` and calls `gallery.update(options())`.

## The demo assets

All assets are delivered from Cloudinary's `demo` cloud:

* The sneaker images and the 360 spin frames were rendered from the 3D model `docs/3d/red_sneaker`. One image has a generated background.
* The lifestyle video was generated from a still with Cloudinary's image-to-video API. Its English captions and French and Polish subtitles are WebVTT files, hosted as raw assets next to the video.
* The audio-described version of the video adds a text-to-speech narrator describing the action.

To use your own assets, change the `cloudName` and the public IDs in `demo.js`, and make sure client-side asset lists aren't restricted (**Settings > Security > Restricted image types** in the Console).

## Notes

* This is a beta release. Pin an exact version of the library in production.
* The widget needs a page with a width to fill: size the gallery by styling its container, not the widget.

## Learn more

* [Product Gallery guide](https://cloudinary.com/documentation/product_gallery)
* [Product Gallery reference](https://cloudinary.com/documentation/product_gallery_reference)
* [Product Gallery changelog](https://cloudinary.com/documentation/product_gallery_changelog)
* [Accessibility features](https://cloudinary.com/documentation/product_gallery#accessibility)
