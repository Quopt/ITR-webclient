/* Copyright (C) 2018-2026 Quopt IT Services B.V.
 * SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Quopt-Commercial
 *
 * This file is part of ITR (ITR-webclient). It is dual licensed. You may use it
 * under the terms of:
 *   - the GNU Affero General Public License, version 3, as published by the
 *     Free Software Foundation (see the LICENSE file), or
 *   - a commercial licence agreement with Quopt IT Services B.V. (see LICENSING.md).
 *
 * This program is distributed in the hope that it will be useful, but WITHOUT
 * ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS
 * FOR A PARTICULAR PURPOSE. See the GNU Affero General Public License for details.
 */

// CHG-002: keep the HTML handling of jQuery 3.2.1 with jQuery 3.5 and later.
// Up to jQuery 3.4, jQuery turned a self-closing tag that is not a void element, such as <textarea ... />
// or <div ... />, into an opening and a closing tag. jQuery 3.5 stopped doing this. ITS2's own screens and
// possibly content stored by customers rely on the old behaviour (without it the rest of a screen ends up
// inside a textarea). This is the restore described by jQuery in its 3.5 upgrade guide. It keeps the
// behaviour (and the security exposure) of jQuery 3.2.1, which the web client used before CHG-002.
// Load it directly after jquery.js.
(function () {
    var rxhtmlTag = /<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi;
    jQuery.htmlPrefilter = function (html) {
        return html.replace(rxhtmlTag, "<$1></$2>");
    };
})();
