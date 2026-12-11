# Bloxd Coding — Quick JS & CSS Documentation

This package documents browser-side JavaScript, CSS, Bloxd UI class names from the supplied extraction summary, and the separate Bloxd World Code environment.

## Important distinction

- **Quick JS / browser JS** runs in a browser page and can use DOM APIs when permitted by the page environment.
- **Quick CSS** styles browser elements.
- **Bloxd World Code** runs in the game world and uses Bloxd's `api` interface and callbacks. It is not the browser DOM environment.

Do not assume browser APIs such as `document.querySelector()` work in World Code.

## Package contents

- `Quick-JS/`: JavaScript language and DOM reference.
- `Quick-CSS/`: CSS selectors, layout, styling, and responsive design.
- `Bloxd-UI/`: shop-related class reference from the available extraction summary.
- `World-Code/`: environment distinction and safe starter examples.
- `Examples/`: small reusable examples.

## Extraction coverage warning

The available extraction summary reported 389 classes, 60 shop-related entries, and 448 CSS rules. The actual complete class dump, complete CSS, and full HTML were not present in the material available for this package. Therefore, this ZIP documents the class names that were actually supplied and does not invent the remaining class names or rules.

To produce a genuinely exhaustive class-by-class reference, add the original extraction files (for example `classes.json`, `shop.json`, `styles.css`, and `shop.html`) and regenerate the UI reference from those source files.
