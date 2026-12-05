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
//# sourceURL=EditorTemplate/init.js

(function() { // iife to prevent pollution of the global memspace

// add the portlet at the proper place, add portlet.html to AdminInterfacePortlets
    var EditorDiv = $('<div class="container-fluid" id="XXXInterfaceSessionEdit" style="display: none;">');
    $('#ITSMainDiv').append(EditorDiv);

    $(EditorDiv).load(ITSJavaScriptVersion + '/Plugins/XXX/editor.html', function () {
       // things to do after loading the html
    });

    var ITSXXXEditor = function () {
        this.info = new ITSPortletAndEditorRegistrationInformation('326eacf4-0357-4288-8fae-176470deb4ef', 'XXX editor', '1.0', 'Copyright (C) 2018-2026 Quopt IT Services B.V.', 'Purpose of this plugin');
        this.path = "XXX";
    };

    ITSXXXEditor.prototype.init=function () {
    };

    ITSXXXEditor.prototype.hide= function () {
        $('#XXXInterfaceSessionEdit').hide();
    };

    ITSXXXEditor.prototype.show=function () {
        if (getUrlParameterValue('SessionID')) {
            SessionID = getUrlParameterValue('SessionID');
            $('#NavbarsAdmin').show();
            $('#NavbarsAdmin').visibility = 'visible';
            $('#NavBarsFooter').show();
            $('#XXXInterfaceSessionEdit').show();
            ITSInstance.UIController.initNavBar();
        }
        else // no parameter will not work for this screen
        {
            ITSInstance.UIController.activateScreenPath('Switchboard');
        }
    };

    // register the portlet
    ITSInstance.XXXController = new ITSXXXEditor();
    ITSInstance.UIController.registerEditor(ITSInstance.XXXController);

    // translate the portlet
    ITSInstance.translator.translateDiv("#XXXInterfaceSessionEdit");

    // register the menu items if applicable

})()// IIFE