# Aurora lifestyle images

Generated with the built-in image-generation tool using the existing product photographs as the product references and the three supplied images as style references.

For each product/color combination:
1. `closeup` — an original adult model wearing the exact piece on the appropriate body part, with natural skin texture and the jewellery in focus.
2. `mirror` — a different original adult model taking an iPhone-style mirror photo in coordinated, modest clothing.
3. `box` — the same product in an open ivory velvet jewellery box with diagonal sunset light.

Original catalogue photos remain first in the galleries. These are additional AI-generated styling photos.

Exact prompts and product/variant identifiers are recorded in `prompts-01.json` through `prompts-06.json` in this folder. References set the product design, metal finish, stones and color; the style images supply only mood and composition. Prompts exclude extra jewellery, logos, text, watermarks and collages.

## Corrected images

The built-in image generator created 24 corrected images saved as `*-v2.webp`. Original assets are preserved. The active galleries use these replacements for the watch, seven earring designs, both swan colors, and the matching ring and bracelet set. The set also has a corrected studio image.

Correction prompts and reference paths are in `corrections-prompts-1.json` through `corrections-prompts-4.json`. `corrections-catalogue.json` records the 24 output paths and dimensions. `corrections-preview.webp` shows representative results. Corrections address wrist fit, one earring per visible ear, smaller jewelry scale, and both pieces of the ring/bracelet set.

## Earring size adjustment

The flower (AU-005) and butterfly (AU-003) model photographs now use `-v4.webp` versions edited against the real product photographs, preserving the ribbed five-petal flower and embossed butterfly wing pattern. `earring-identity-prompts.json` records the final built-in image-generation prompts, references, and saved outputs. `earring-identity-preview.webp` previews the four replacements. Earlier model image paths are normalized to these replacements in storefront galleries.

The ring and bracelet model photos were separately corrected using the supplied studio photo as the authoritative design reference. `au-007-closeup-v3.webp` and `au-007-mirror-v3.webp` replace the earlier model photos in active galleries, keeping the broad interlocking polished/pavé motif. Exact built-in image-generation edit prompts and reference paths are recorded in `ring-set-identity-prompts.json`.

The twelve `au-001`, `au-003`, `au-004`, `au-005`, `au-006` and `au-010` closeup/mirror photographs ending in `-v3.webp` enlarge the earrings to a medium decorative scale (approximately 1.5–2 times the previous image size). Each visible ear still wears one earring. These were edited with the built-in image generator. The supplied photos are the edit targets; faces, outfits, pose, background and framing are preserved. `earring-scale-prompts.json` records the exact prompts, reference files and output paths. `earring-scale-catalogue.json` records dimensions, and `earring-scale-preview.webp` shows all twelve images.
