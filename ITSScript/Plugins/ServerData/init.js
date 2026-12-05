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
//# sourceURL=ServerData/init.js

(function() { // iife to prevent pollution of the global memspace

// add the portlet at the proper place, add portlet.html to AdminInterfacePortlets
    var EditorDiv = $('<div class="container-fluid" id="ServerDataInterfaceSessionEdit" style="display: none;">');
    $('#ITSMainDiv').append(EditorDiv);

    $(EditorDiv).load(ITSJavaScriptVersion + '/Plugins/ServerData/editor.html', function () {
       // things to do after loading the html
    });

    var ITSServerDataEditor = function () {
        this.info = new ITSPortletAndEditorRegistrationInformation('16c87ae1-1aa3-4deb-9650-b46fd684eb0c', 'ServerData editor', '1.0', 'Copyright (C) 2018-2026 Quopt IT Services B.V.', 'View server logs');
        this.path = "ServerData";
    };

    ITSServerDataEditor.prototype.init=function () {
    };

    ITSServerDataEditor.prototype.hide= function () {
        $('#ServerDataInterfaceSessionEdit').hide();
    };

    ITSServerDataEditor.prototype.show=function () {
        $('#NavbarsAdmin').show();
        $('#NavbarsAdmin').visibility = 'visible';
        $('#NavBarsFooter').show();
        $('#ServerDataInterfaceSessionEdit').show();
        ITSInstance.UIController.initNavBar();

    };

    ITSServerDataEditor.prototype.getData = function () {
        this.dataLoaded = {};
        $('#ServerDataDiv-ServerDataTable').empty();
        ITSInstance.JSONAjaxLoader($('#ServerDataDiv-SourceSelect').val() , this.dataLoaded,this.generateDataTable.bind(this), this.getDataError.bind(this),
            'ITSObject', $('#ServerDataDiv-PageNr').val(), $('#ServerDataDiv-PageAmount').val(),
            $('#ServerDataDiv-Sort').val(), $('#ServerDataDiv-ArchivedCheck').is(':checked') ? "Y": "N",
            $('#ServerDataDiv-MasterCheck').is(':checked') ? "Y": "N",
            $('#ServerDataDiv-MasterCheck').is(':checked') ? "N": "Y",
            $('#ServerDataDiv-Filter').val() );
    };

    ITSServerDataEditor.prototype.getDataError = function () {
        ITSInstance.UIController.showError("ITSServerDataEditor.LoadError","Retrieving data failed. Please try again.");
    };

    ITSServerDataEditor.prototype.generateDataTable = function () {
        $('#ServerDataDiv-ServerDataTable').append( makeHTMLTableBasedOnObject(this.dataLoaded ) );
    };

    // register the portlet
    ITSInstance.ServerDataController = new ITSServerDataEditor();
    ITSInstance.UIController.registerEditor(ITSInstance.ServerDataController);

    // translate the portlet
    ITSInstance.translator.translateDiv("#ServerDataInterfaceSessionEdit");
})()// IIFE