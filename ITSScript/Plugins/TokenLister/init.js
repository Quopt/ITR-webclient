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
//# sourceURL=TokenLister/init.js

(function() { // iife to prevent pollution of the global memspace

// add the portlet at the proper place, add portlet.html to AdminInterfacePortlets
    var EditorDiv = $('<div class="container-fluid" id="TokenListerInterfaceTokenEdit" style="display: none;">');
    $('#ITSMainDiv').append(EditorDiv);

    $(EditorDiv).load(ITSJavaScriptVersion + '/Plugins/TokenLister/editor.html', function () {
       // things to do after loading the html
    });

    var ITSTokenListerEditor = function () {
        this.info = new ITSPortletAndEditorRegistrationInformation('ccac617d-6146-436e-9996-88ed0b6e8edd', 'TokenLister viewer', '1.0', 'Copyright (C) 2018-2026 Quopt IT Services B.V.', 'List active logged in users');
        this.path = "TokenLister";

        this.tablePart1 = "  <table notranslate class=\"table col-12 table-responsive w-100 d-block d-md-table\">" +
            "  <thead>" +
            "  <tr>" +
            "   <th scope=\"col\">#</th>" +
            "   <th class='d-none d-sm-table-cell' id=\"ITSTokenListerEditor_CompanyNameHeader\" scope=\"col\">Company</th>" +
            "   <th id=\"ITSTokenListerEditor_UserNameHeader\" scope=\"col\">Name</th>" +
            "   <th class='d-none d-sm-table-cell' id=\"ITSTokenListerEditor_TokenValidatedHeader\" scope=\"col\">Last validation date and time</th>" +
            "   <th class='d-none d-sm-table-cell' id=\"ITSTokenListerEditor_IsTestTakingUserHeader\" scope=\"col\">Test taking user</th>" +
            "   <th scope=\"col\"></th>" +
            "  </tr>" +
            "  </thead>" +
            "  <tbody>" ;
        this.tablePart2 = "  <tr>" +
            "   <th scope=\"row\">%%NR%%</th>" +
            "   <td class='d-none d-sm-table-cell'><span notranslate>%%COMPANYNAME%%</span></td>" +
            "   <td><span notranslate>%%USERNAME%%</span></td>" +
            "   <td class='d-none d-sm-table-cell'><span notranslate>%%TOKENVALIDATED%%</span></td>" +
            "   <td class='d-none d-sm-table-cell'><span notranslate>%%ISTESTTAKINGUSER%%</span></td>" +
            "  </tr>";
        this.tablePart3 = "</tbody></table>" ;

        this.mUserName = /%%USERNAME%%/g;
        this.mCompanyName = /%%COMPANYNAME%%/g;
        this.mNR = /%%NR%%/g;
        this.mTokenValidated = /%%TOKENVALIDATED%%/g;
        this.mIsTestTakingUser = /%%ISTESTTAKINGUSER%%/g;
    };

    ITSTokenListerEditor.prototype.init=function () {
    };

    ITSTokenListerEditor.prototype.hide= function () {
        $('#TokenListerInterfaceTokenEdit').hide();
    };

    ITSTokenListerEditor.prototype.show=function () {
        $('#NavbarsAdmin').show();
        $('#NavbarsAdmin').visibility = 'visible';
        $('#NavBarsFooter').show();
        $('#TokenListerInterfaceTokenEdit').show();
        ITSInstance.UIController.initNavBar();

        this.TokensList = {};
        ITSInstance.UIController.showInterfaceAsWaitingOn();
        this.loadList();
    };

    ITSTokenListerEditor.prototype.loadList = function () {
        if ($('#TokenListerInterfaceEditTokenEditHeader').is(':visible')) {
            ITSInstance.JSONAjaxLoader('tokens', this.TokensList, this.listLoaded.bind(this), this.listLoadingFailed.bind(this), 'ITSObject', 0, 99999,
                "CompanyID, UserID", "N", "Y", "N", this.filter, this.searchField);
        }
    };

    ITSTokenListerEditor.prototype.listLoaded = function () {
        ITSInstance.UIController.showInterfaceAsWaitingOff();
        // generate table header
        this.generatedTable = this.tablePart1;
        var compFound = {};

        // generate the records for the returned data
        for (var i=0; i < this.TokensList.length; i++) {
            var rowText = this.tablePart2;
            rowText = rowText.replace( this.mNR, i+1 );
            rowText = rowText.replace( this.mUserName, this.TokensList[i].UserID );
            compFound = ITSInstance.companies.findOtherCompanyByID(this.TokensList[i].CompanyID);
            if (compFound !== undefined) {
                rowText = rowText.replace(this.mCompanyName, compFound.CompanyName);
            } else {
                rowText = rowText.replace(this.mCompanyName, "-");
            }
            rowText = rowText.replace( this.mTokenValidated, convertISOtoITRDate( this.TokensList[i].TokenValidated) );
            rowText = rowText.replace( this.mIsTestTakingUser, this.TokensList[i].IsTestTakingUser ? '<i class=\"fa fa-sm fa-check\"></i>' : "" );

            this.generatedTable += rowText;
        }

        // replace the div contents with the generated table
        $('#TokenListerTable').empty();
        $('#TokenListerTable').append(this.generatedTable + this.tablePart3);

        ITSInstance.translator.translateDiv("#TokenListerInterfaceTokenEdit");
    };

    ITSTokenListerEditor.prototype.listLoadingFailed = function () {
        ITSInstance.UIController.showInterfaceAsWaitingOff();
        ITSInstance.UIController.showError("ITSTokenLister.LoadListFailed", "The active user list could not be loaded at this moment.", '',
            'window.history.back();');
    };

    // register the portlet
    ITSInstance.TokenListerController = new ITSTokenListerEditor();
    ITSInstance.UIController.registerEditor(ITSInstance.TokenListerController);

    // translate the portlet
    ITSInstance.translator.translateDiv("#TokenListerInterfaceTokenEdit");

    ITSInstance.MessageBus.subscribe("CurrentCompany.Refreshed", ITSInstance.TokenListerController.loadList.bind(ITSInstance.TokenListerController));

    // register the menu items if applicable

})()// IIFE