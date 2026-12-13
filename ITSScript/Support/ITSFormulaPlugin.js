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

// HugeRTE plugin "itrformula" (CHG-002): formula editor that replaces the FMath editor.
// A toolbar button opens a dialog with ITSFormulaEditor.html in an iframe. That page holds a MathLive
// <math-field> (js/mathlive/, MIT) and draws the formula with MathJax (js/mathjax/, Apache-2.0) as a PNG
// picture. The stored format is the one FMath used, so old and new formulas show the same way everywhere
// (reports, test taking, exports):
//   <img alt="MathML (base64):..." src="data:image/png;base64,...">
// plus data-latex="..." so a new formula can be opened and changed again. An old FMath formula has no
// LaTeX: it is typed again (MathLive does not read MathML).
// MathLive and MathJax are loaded only when the dialog is opened, and only from the own server.

(function () {
    var editorPage = new URL('ITSScript/Support/ITSFormulaEditor.html', document.baseURI).href;

    function escapeAttribute(text) {
        return String(text).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function isFormula(node) {
        return node && node.nodeName == 'IMG' && String(node.getAttribute('alt') || '').indexOf('MathML (base64):') == 0;
    }

    // resolves to the itrFormula object of the editor page once it is ready
    function editorPageReady(frame) {
        return new Promise(function (resolve, reject) {
            var tries = 0;
            (function check() {
                var page = frame.contentWindow && frame.contentWindow.itrFormula;
                if (page) { page.ready.then(function () { resolve(page); }, reject); return; }
                if (++tries > 200) { reject(new Error('The formula editor could not be loaded')); return; }
                setTimeout(check, 50);
            })();
        });
    }

    function openDialog(editor) {
        var selected = editor.selection.getNode();
        var formula = isFormula(selected) ? selected : null;
        var latex = formula ? (formula.getAttribute('data-latex') || '') : '';
        var page = null;
        var dialog = editor.windowManager.open({
            title: 'Formula',
            size: 'medium',
            body: { type: 'panel', items: [{ type: 'htmlpanel',
                html: '<iframe id="itrformula-frame" src="' + editorPage + '" style="display:block; width:100%; height:110px; border:0;"></iframe>' }] },
            buttons: [{ type: 'cancel', text: 'Cancel' }, { type: 'submit', text: 'Insert', primary: true }],
            onSubmit: function (api) {
                if (!page) return;
                api.block('');
                page.getFormula().then(function (result) {
                    api.close();
                    if (!result) return;
                    if (formula) { editor.selection.select(formula); }
                    editor.insertContent('<img alt="MathML (base64):' + result.mathmlBase64 + '" data-latex="' + escapeAttribute(result.latex) +
                        '" src="' + result.src + '" width="' + result.width + '" height="' + result.height + '" />');
                }, function (error) {
                    api.unblock();
                    editor.notificationManager.open({ text: String(error && error.message || error), type: 'error' });
                });
            }
        });
        dialog.block('');
        editorPageReady(document.getElementById('itrformula-frame')).then(function (ready) {
            page = ready;
            dialog.unblock();
            page.setLatex(latex);
        }, function (error) {
            dialog.close();
            editor.notificationManager.open({ text: String(error && error.message || error), type: 'error' });
        });
    }

    hugerte.PluginManager.add('itrformula', function (editor) {
        editor.ui.registry.addButton('itrformula', {
            text: '\u03A3',
            tooltip: 'Formula',
            onAction: function () { openDialog(editor); }
        });
        return { getMetadata: function () { return { name: 'ITR formula editor (MathLive + MathJax)' }; } };
    });
})();
