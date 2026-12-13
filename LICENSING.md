# Licensing

Copyright (C) 2018-2026 Quopt IT Services B.V. (KvK 58401032), the Netherlands.

This repository is part of **ITR**, an assessment platform for authoring, administering, scoring, norming and reporting psychological tests and assessments.

ITR is **dual licensed**. You may choose one of these two options.

## Option 1: GNU Affero General Public License, version 3

You may use, study, change and share this repository under the terms of the GNU Affero General Public License, version 3 (AGPL-3.0). The full text is in the [LICENSE](LICENSE) file.

In short, and without replacing the licence text:
- you may use ITR for any purpose, also commercially;
- if you distribute ITR, or a modified version of it, you must make the complete source code available under the AGPL-3.0;
- if you let users interact with a modified version of ITR **over a network** (for example as a web service or SaaS), you must offer those users the complete source code of your modified version under the AGPL-3.0;
- ITR comes without any warranty.

SPDX identifier: `AGPL-3.0-only`

## Option 2: Commercial licence

If the AGPL-3.0 does not fit your situation, a commercial licence from Quopt IT Services B.V. is available. Examples:
- you want to combine ITR with proprietary software without publishing your source code;
- you offer ITR as a service and do not want to share your modifications;
- your organisation does not allow AGPL software;
- you need warranties, support or indemnification.

Contact: **sales@quopt.com**

SPDX identifier: `LicenseRef-Quopt-Commercial`

## Which files are covered

Files that contain a header with `SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Quopt-Commercial`, and all other files written by Quopt IT Services B.V., are covered by this dual licence. Assessment content (test definitions, screen templates, report templates and translations) is covered as well. Those JSON files carry the notice in a `_copyright` field.

**Third-party components** keep their own licences. They are not relicensed by Quopt. See the section "Third-party components" below, if present, and the licence notices inside those components.

## Earlier versions

Earlier versions of some ITR repositories were published under the Artistic License 2.0 or the AGPL-3.0. Copies obtained under those licences keep the rights that were granted at the time. This repository, from the version that contains this file, is published under the dual licence described here.

## Contributions

Contributions are welcome. To keep dual licensing possible, every contributor signs the [Contributor License Agreement](CLA.md). See [CONTRIBUTING.md](CONTRIBUTING.md).

## Trademarks

This licence does not grant any rights to the names "ITR", "Quopt" or "TestDimensions", or to related logos, except as needed to describe the origin of the software.

## Third-party components

This repository includes components from other authors. They keep their own licences and are **not** covered by the dual licence above. They include, among others:

| Component | Location | Licence |
|---|---|---|
| HugeRTE | `js/hugerte/` | MIT |
| MathLive | `js/mathlive/` | MIT |
| MathJax | `js/mathjax/` | Apache-2.0 |
| Ace editor | `js/ace/` | BSD |
| Font Awesome Free | `js/fontawesome/` | icons CC BY 4.0, fonts SIL OFL 1.1, code MIT |
| Bootstrap, Popper | `js/bootstrap/`, `js/popper/` | MIT |
| jQuery | `js/jquery/` | MIT |
| Datejs | `js/datejs/` | MIT |
| flatpickr | `js/flatpickr/` | MIT |
| Moment.js, jstz | `js/moment/`, `js/jstz/` | MIT |
| JSZip | `js/jszip/` | MIT or GPLv3 (dual; used under MIT) |
| Chart.js | `js/chartjs/` | MIT |
| Coloris | `js/coloris/` | MIT |
| qrcode-generator | `js/qrcode-generator/` | MIT |
| Tag Manager | `js/tagmanager/` | MPL-2.0 (file-level copyleft: a changed file stays available under the MPL-2.0; licence text at https://mozilla.org/MPL/2.0/) |
| bootstrap-combobox | `js/bootstrap-combobox/` | Apache-2.0 |
| bootstrap4-toggle, bootstrap-toggle, enums | `js/bootstrap4-toggle/`, `js/bootstrap-toggle/`, `js/enums/` | MIT |
| Fonts: Lato, Roboto Slab, Alegreya Sans, Indie Flower, Pacifico (Fontsource copies of Google Fonts, unmodified) | `js/fonts/` | SIL Open Font License 1.1 (Roboto Slab: Apache-2.0); licence files next to the fonts |
| simple-statistics | `ITSScript/Support/simple-statistics.js` | ISC (`ITSScript/Support/LICENSE-simple-statistics.txt`) |

The pictures in `images/` are Quopt's own work and are covered by the dual licence.

Check the notice inside each component for the exact terms. This table is informative; the licence files and headers of the components themselves prevail.
