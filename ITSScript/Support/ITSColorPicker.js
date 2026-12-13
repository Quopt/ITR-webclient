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

// Colour picker for screen template variables of type "C" in the test editor (CHG-002).
// Replaces jscolor 2.0.5 (GPLv3) by Coloris (MIT, js/coloris/) and keeps the historic behaviour:
//  - the stored value is six hexadecimal characters in upper case without '#' (templates add the
//    '#' themselves, as in background-color:#%%CardColorFront%%);
//  - opening the editor never changes or saves a stored value; an empty or invalid value is shown
//    as it is (owner decision 2026-12-08: no FFFFFF shown for an empty field);
//  - typing is saved as typed by the field's own onkeyup/onchange attributes (unchanged);
//  - a colour picked in the picker is written as RRGGBB and saved through the field's own onchange.
// Coloris works on a small swatch next to the field, so it never rewrites the text field itself.

var ITSColorPicker = {
    configured: false,

    // the colour of a stored value as '#rrggbb', or '' when it is not a valid hexadecimal colour
    toCssColour: function (value) {
        var v = String(value || '').trim().replace(/^#/, '');
        if (/^[0-9a-fA-F]{6}$/.test(v)) return '#' + v;
        if (/^[0-9a-fA-F]{3}$/.test(v)) return '#' + v.charAt(0) + v.charAt(0) + v.charAt(1) + v.charAt(1) + v.charAt(2) + v.charAt(2);
        return '';
    },

    // show the colour in the field, with black or white text as jscolor did
    showColour: function (field, swatch) {
        var css = ITSColorPicker.toCssColour(field.value);
        if (css) {
            var r = parseInt(css.substr(1, 2), 16), g = parseInt(css.substr(3, 2), 16), b = parseInt(css.substr(5, 2), 16);
            field.style.backgroundColor = css;
            field.style.color = (0.213 * r + 0.715 * g + 0.072 * b) > 127.5 ? '#000' : '#FFF';
        } else {
            field.style.backgroundColor = '';
            field.style.color = '';
        }
        if (swatch) {
            swatch.value = css;
            swatch.style.backgroundColor = css;
        }
    },

    themeMode: function () {
        return (document.body && document.body.getAttribute('data-theme') == 'dark') ? 'dark' : 'light';
    },

    configure: function () {
        if (ITSColorPicker.configured) return;
        ITSColorPicker.configured = true;
        Coloris({ el: '.itr-colorpicker-swatch', wrap: false, alpha: false, format: 'hex', formatToggle: false,
            focusInput: false, themeMode: ITSColorPicker.themeMode() });
    },

    // install the picker on every field with class itr-colorpicker that does not have one yet
    install: function () {
        ITSColorPicker.configure();
        var fields = document.querySelectorAll('input.itr-colorpicker');
        for (var i = 0; i < fields.length; i++) {
            ITSColorPicker.installOn(fields[i]);
        }
    },

    installOn: function (field) {
        if (field.getAttribute('data-itr-colorpicker') == 'installed') {
            ITSColorPicker.showColour(field, field.nextSibling);
            return;
        }
        field.setAttribute('data-itr-colorpicker', 'installed');
        var swatch = document.createElement('input');
        swatch.type = 'text';
        swatch.readOnly = true;
        swatch.tabIndex = -1;
        swatch.className = 'itr-colorpicker-swatch';
        swatch.setAttribute('NoTranslate', '');
        swatch.setAttribute('aria-label', 'colour picker');
        field.parentNode.insertBefore(swatch, field.nextSibling);
        ITSColorPicker.showColour(field, swatch);

        field.addEventListener('input', function () { ITSColorPicker.showColour(field, swatch); });
        field.addEventListener('keyup', function () { ITSColorPicker.showColour(field, swatch); });
        // the theme is set before the picker opens: setting it while open would hide the picker again
        swatch.addEventListener('pointerdown', function () {
            Coloris.set({ themeMode: ITSColorPicker.themeMode() });
        });
        // while picking: only the preview follows; nothing is saved yet
        swatch.addEventListener('input', function () {
            swatch.style.backgroundColor = swatch.value;
        });
        // Coloris fires change when the picker closes with another colour than before
        swatch.addEventListener('change', function () {
            var css = ITSColorPicker.toCssColour(swatch.value);
            if (!css) return;
            field.value = css.substr(1).toUpperCase();
            ITSColorPicker.showColour(field, swatch);
            field.dispatchEvent(new Event('change', { bubbles: true }));
        });
    }
};
