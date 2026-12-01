# CHANGELOG.md

## 5.14.0

### Minor Changes

- [#19](https://github.com/shopwell-shop/meteor/pull/19) [`4f19a67`](https://github.com/shopwell-shop/meteor/commit/4f19a67eda0fd1294ed262711340ab7514dc8739) Thanks [@xgll7](https://github.com/xgll7)! - Added multiple icons:
  `regular-vector-graphics`
  `regular-zipper`
  `solid-vector-graphics`
  `solid-zipper`

### Patch Changes

- [#19](https://github.com/shopwell-shop/meteor/pull/19) [`4f19a67`](https://github.com/shopwell-shop/meteor/commit/4f19a67eda0fd1294ed262711340ab7514dc8739) Thanks [@xgll7](https://github.com/xgll7)! - Accept Figma personal access tokens with any prefix in `FIGMA_TOKEN`. Newer tokens start with `figp_` and were rejected by the `figd_` check

## 5.13.1

### Patch Changes

- [#16](https://github.com/shopwell-shop/meteor/pull/16) [`8acfd4f`](https://github.com/shopwell-shop/meteor/commit/8acfd4fa2805fe1199c1e1d636c5e7aa06348f1c) Thanks [@xgll7](https://github.com/xgll7)! - Include the complete Apache-2.0 LICENSE and legal NOTICE in every published package.

## 5.13.0

### Minor Changes

- [#12](https://github.com/shopwell-shop/meteor/pull/12) [`a41ce36`](https://github.com/shopwell-shop/meteor/commit/a41ce36c68b5434e3ab6d2cdad807d4d20902b2e) Thanks [@xgll7](https://github.com/xgll7)! - Added multiple icons:
  `regular-shopping-bag-return`
  `solid-shopping-bag-return`

## 5.12.0

### Minor Changes

- [#3](https://github.com/shopwell-shop/meteor/pull/3) [`d77f829`](https://github.com/shopwell-shop/meteor/commit/d77f8292c800330a9a92d58552b7f54338ff40d7) Thanks [@xgll7](https://github.com/xgll7)! - Added multiple icons:
  `regular-shopping-bag-return`
  `solid-shopping-bag-return`

## 5.11.0

### Minor Changes

- [#1187](https://github.com/shopwell-shop/meteor/pull/1187) [`54f20ca`](https://github.com/shopwell-shop/meteor/commit/54f20cafd3e586303bed2fdc0e3a9df59773e6f0) Thanks [@arnoldstoba](https://github.com/arnoldstoba)! - Replace the generated SCSS stylesheet with pure CSS. Import `icons/meteor-icon-kit.css` — stable filename, fixed `px` units. The hash-suffixed `meteor-icon-kit-<hash>.css` file is no longer generated. The old `icons/meteor-icon-kit.scss` path still works as a plain-CSS copy but is deprecated.

## 5.10.0

### Minor Changes

- [#1312](https://github.com/shopwell-shop/meteor/pull/1312) [`4fdee56`](https://github.com/shopwell-shop/meteor/commit/4fdee561f0dd0121f0aa8fbc780a62141ab713ab) Thanks [@github-actions](https://github.com/apps/github-actions)! - Added icons:
  `regular-trust`
  `solid-trust`

## 5.9.1

### Patch Changes

- [#1289](https://github.com/shopwell-shop/meteor/pull/1289) [`5377579`](https://github.com/shopwell-shop/meteor/commit/5377579ac8b450ea9a86557c91216cc69d29937b) Thanks [@arnoldstoba](https://github.com/arnoldstoba)! - Move the Figma sync tooling (`@t3-oss/env-core`, `dotenv`, `ora`, `winston`, `zod`) to `devDependencies`. It is only used by the unpublished icon sync script — installs get ~10 MB smaller. If you imported one of these packages without declaring it, add it to your own `dependencies`.

## 5.9.0

### Minor Changes

- [#1263](https://github.com/shopwell-shop/meteor/pull/1263) [`ca51ea5`](https://github.com/shopwell-shop/meteor/commit/ca51ea5ec04da206f20e726c55ab1278d860965c) Thanks [@alastair-simon](https://github.com/alastair-simon)! - Added multiple icons:
  `regular-panel-bottom`
  `regular-panel-left`
  `regular-panel-right`
  `regular-panel-top`
  `regular-shopwell-copilot`
  `solid-panel-bottom`
  `solid-panel-left`
  `solid-panel-right`
  `solid-panel-top`
  `solid-shopwell-copilot`

  Modified icons:
  `regular-cog`
  `solid-cog`

## 5.8.0

### Minor Changes

- [#1162](https://github.com/shopwell-shop/meteor/pull/1162) [`ed965bd`](https://github.com/shopwell-shop/meteor/commit/ed965bdd41fe9972ba15319ccf0077dd14026ec2) Thanks [@alastair-simon](https://github.com/alastair-simon)! - Modified icons:
  `shopwell-intelligence`
  `shopwell-nexus`
  `shopwell-payments`

## 5.7.0

### Minor Changes

- [#1144](https://github.com/shopwell-shop/meteor/pull/1144) [`d5fe2db`](https://github.com/shopwell-shop/meteor/commit/d5fe2dbb90ca5fa9513d9fc3626548e902a660c8) Thanks [@alastair-simon](https://github.com/alastair-simon)! - Added multiple icons:
  `regular-bitcoin`
  `regular-british-pound`
  `regular-filter-alt`
  `regular-indian-rupee`
  `regular-japanese-yen`
  `regular-shopwell-intelligence`
  `regular-shopwell-nexus`
  `regular-shopwell-payments`
  `regular-swiss-franc`
  `regular-us-dollar`
  `solid-bitcoin`
  `solid-british-pound`
  `solid-filter-alt`
  `solid-indian-rupee`
  `solid-japanese-yen`
  `solid-shopwell-intelligence`
  `solid-shopwell-nexus`
  `solid-shopwell-payments`
  `solid-swiss-franc`
  `solid-us-dollar`

- [#1144](https://github.com/shopwell-shop/meteor/pull/1144) [`d5fe2db`](https://github.com/shopwell-shop/meteor/commit/d5fe2dbb90ca5fa9513d9fc3626548e902a660c8) Thanks [@alastair-simon](https://github.com/alastair-simon)! - Modified icons:
  `regular-cog-s`
  `solid-cog-s`

## 5.6.0

### Minor Changes

- 809847f: Add multiple icons:

  - `regular-bolt`
  - `solid-bolt`
  - `regular-database-alt`
  - `solid-database-alt`
  - `regular-flame`
  - `solid-flame`
  - `regular-snowflake`
  - `solid-snowflake`
  - `regular-upscale`
  - `solid-upscale`

## 5.5.0

### Minor Changes

- 0f5575d: Add icons

  - Add `face-confused`
  - Add `face-frown-slight`
  - Add `face-meh-blank`
  - Add `face-meh`
  - Add `face-smile-relaxed`
  - Add `face-smile-upside-down`
  - Add `face-smile`
  - Add `face-smirking`
  - Add `face-unamused`

- a1c2414: Add crop icon

## 5.4.0

### Minor Changes

- ec91cce: Add solid and regular "plans" icon

## 5.3.0

### Minor Changes

- e15e23a: Add share icon

## 5.2.1

### Patch Changes

- 9b441e6: We've fixed and issue that prevented two icons from being available as solid variant.

  Fixed:

  - `solid/e-scooter`
  - `solid/balance-scale`

## 5.2.0

We've added _X_ to the set of social network icons. Farewell Larry 🐦
Added:

- `regular/x`
- `solid/x`
- `regular/tiktok`
- `solid/tiktok`
- `regular/stackoverflow`
- `solid/stackoverflow`
- `regular/slack`
- `solid/slack`
- `regular/3D`
- `solid/3D`
- `regular/AR`
- `solid/AR`

Updated:

- Adjusted visual alignment of arrows and chevrons

## 5.1.0

Revelio ✨
Added:

- `regular/wand-magic`
- `solid/wand-magic`
- `regular/wand-magic-sparkles`
- `solid/wand-magic-sparkles`
- `regular/sparkle`
- `solid/sparkle`
- `regular/sparkles`
- `solid/sparkles`

## 5.0.0

Added:

- `regular/artificial-intelligence`
- `solid/artificial-intelligence`
- `regular/cloud`
- `solid/cloud`
- `regular/line-column`
- `solid/line-column`
- `regular/line-column-xs`

Updated:

- `regular/filter`
- `solid/filter`

Breaking change:

- Renamed `delete-coloumn` to `delete-column`
- Renamed `insert-coloumn-after` to `insert-column-after`
- Renamed `insert-coloumn-before` to `insert-column-before`
- Removed `regular/wand-magic` (available in 5.1.0)
- Removed `solid/wand-magic` (available in 5.1.0)
- Removed `regular/wand-magic-sparkles` (available in 5.1.0)
- Removed `solid/wand-magic-sparkles` (available in 5.1.0)
- Removed `regular/sparkle` (available in 5.1.0)
- Removed `solid/sparkle` (available in 5.1.0)
- Removed `regular/sparkles` (available in 5.1.0)
- Removed `solid/sparkles` (available in 5.1.0)

## 4.6.0

Revelio ✨
Added:

- `regular/wand-magic`
- `solid/wand-magic`
- `regular/wand-magic-sparkles`
- `solid/wand-magic-sparkles`
- `regular/sparkle`
- `solid/sparkle`
- `regular/sparkles`
- `solid/sparkles`

## 4.5.0

Added:

- `regular/image-text`
- `solid/image-text`

## 4.4.0

Changed:

- `regular/microphone-slash`
- `solid/microphone-slash`
- `regular/video-slash`
- `solid/video-slash`
- `regular/phone-slash`
- `solid/phone-slash`
- `regular/eye-slash`
- `solid/eye-slash`
- `regular/volume-mute`
- `solid/volume-mute`
- `regular/bell-slash`
- `solid/bell-slash`

Added:

- `regular/mobile-slash`
- `solid/mobile-slash`
- `regular/tablet-slash`
- `solid/tablet-slash`
- `regular/desktop-slash`
- `solid/desktop-slash`

## 4.3.0

Added:

- `regular/globe` and `solid/globe`

## 4.2.0

Added:

- `regular/link-horizontal` and `solid/link-horizontal`
- `regular/link-horizontal-slash` and `solid/link-horizontal-slash`
- CSS is now generated along svgs files

## 2.1.0

Added:

- `regular/party-horn` and `solid/party-horn`
- `regular/google` and `solid/google`

Fixed: - Fix size and path issues of `regular/shopwell` and `solid/shopwell`

## 2.0.0

Breaking change:

- Updated names of icons: `solid/thumbs-up`, `regular/thumbs-up`, `regular/times-hexagon`, `regular/thumbs-down`

## 1.1.0

Fix:

- Before creating the SVG icons all existing icons will be deleted. This will allow to delete icons

Features:

- Only include the `icons` folder in the NPM package

## 1.0.0

Features:

- Initial release of the icon kit

<!--

## 1.7.0 (2014-08-13)

Security:

  - Fix for CVE-2013-0334, installing gems from an unexpected source -> [95f32s5b](http://www.google.com)

Features:

  - Gemfile `source` calls now take a block containing gems from that source -> [95f32s5b](http://www.google.com)
  - added the `:source` option to `gem` to specify a source -> [95f32s5b](http://www.google.com)

Fix:

  - warn on ambiguous gems available from more than one source -> [95f32s5b](http://www.google.com)

  -->
