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
//# sourceURL=TranslationEditor/init.js

(function() { // iife to prevent pollution of the global memspace

// add the portlet at the proper place, add portlet.html to AdminInterfacePortlets
    var EditorDiv = $('<div class="container-fluid" id="TranslationEditorInterfaceSessionEdit" style="display: none;">');
    $('#ITSMainDiv').append(EditorDiv);

    $(EditorDiv).load(ITSJavaScriptVersion + '/Plugins/TranslationEditor/editor.html', function () {
       // things to do after loading the html
    });

    var ITSTranslationEditorEditor = function () {
        this.info = new ITSPortletAndEditorRegistrationInformation('5d7f321a-7d9e-49c9-93ce-d4e0e430a699', 'TranslationEditor editor', '1.0', 'Copyright (C) 2018-2026 Quopt IT Services B.V.', 'With this plugin you can change the server side translations.');
        this.path = "TranslationEditor";
//class="table col-12 table-responsive w-100 d-block d-md-table
        this.tablePart1 = "  <table notranslate class=\"table col-12\" style='table-layout: fixed; word-wrap: break-word;'>" +
            "  <thead>" +
            "  <tr>" +
            "   <th style=\"width: 5%\" scope=\"col\">#</th>" +
            "   <th style=\"width: 15%\" id=\"ITSTranslationEditor_ID\" scope=\"col\">ID</th>" +
            "   <th style=\"width: 15%\" id=\"ITSTranslationEditor_Original\" scope=\"col\">Original text</th>" +
            "   <th style=\"width: 15%\" id=\"ITSTranslationEditor_Translation\" scope=\"col\">Translated text</th>" +
            "   <th style=\"width: 50%\" id=\"ITSTranslationEditor_NewTranslation\" scope=\"col\">New text</th>" +
            "  </tr>" +
            "  </thead>" +
            "  <tbody>" ;
        this.tablePart2 = "  <tr>" +
            "   <td style=\"width: 5%\" ><span notranslate'>%%COUNT%%</span></td>" +
            "   <td style=\"width: 15%\"><span notranslate'>%%ID%%</span></td>" +
            "   <td style=\"width: 15%\"><span notranslate'>%%ORIGINAL%%</span></td>" +
            "   <td style=\"width: 15%\"><span notranslate'>%%TRANSLATION%%</span></td>" +
            "   <td style=\"width: 50%\"><input type='text' notranslate class=\"form-control form-control-sm\" value=\"%%TRANSLATIONESCAPED%%\" onchange='ITSInstance.TranslationEditorController.changeTranslation(\"%%ID%%\", this.value);'></input></td>" +
            "  </tr>";
        this.tablePart3 = "</tbody></table>" ;

        this.mCount = /%%COUNT%%/g;
        this.mID = /%%ID%%/g;
        this.mOriginal = /%%ORIGINAL%%/g;
        this.mTranslation = /%%TRANSLATION%%/g;
        this.mTranslationEscaped = /%%TRANSLATIONESCAPED%%/g;
    };

    ITSTranslationEditorEditor.prototype.init=function () {
    };

    ITSTranslationEditorEditor.prototype.hide= function () {
        $('#TranslationEditorInterfaceSessionEdit').hide();
    };

    ITSTranslationEditorEditor.prototype.show=function () {
        $('#NavbarsAdmin').show();
        $('#NavbarsAdmin').visibility = 'visible';
        $('#NavBarsFooter').show();
        $('#TranslationEditorInterfaceSessionEdit').show();
        ITSInstance.UIController.initNavBar();
        ITSInstance.UIController.showInterfaceAsWaitingOn(-1);
        setTimeout(ITSInstance.TranslationEditorController.buildTranslationsList.bind(this), 250);
    };

    ITSTranslationEditorEditor.prototype.buildTranslationsList = function() {
        var transList = ITSInstance.translator.translatedStrings;
        var orgList = ITSInstance.translator.originalStrings;

        $('#TranslationEditorList').empty();

        var newTable = this.tablePart1;
        var tempLine = "";
        var counter = 0;
        for (var prop in transList) {
            tempLine = this.tablePart2;
            counter++;

            tempLine = tempLine.replace( this.mID, prop );
            tempLine = tempLine.replace( this.mCount, counter );
            if (typeof transList[prop].originalValue == "undefined") {
                try {
                    tempLine = tempLine.replace(this.mOriginal, orgList[prop].value);
                } catch(error) {}
            } else {
                tempLine = tempLine.replace(this.mOriginal, transList[prop].originalValue);
            }
            tempLine = tempLine.replace( this.mTranslation, transList[prop].value );
            tempLine = tempLine.replace( this.mTranslationEscaped, transList[prop].value.replaceAll("\"","&quot;") );


            newTable += tempLine;
        }
        newTable += this.tablePart3;

        $('#TranslationEditorList').html(newTable);

        ITSInstance.UIController.showInterfaceAsWaitingOff();
    };

    ITSTranslationEditorEditor.prototype.changeTranslation = function (id, textbox) {
        ITSInstance.translator.translatedStrings[id].value = textbox;
        // fire it off to the server
        ITSInstance.genericAjaxUpdate('translations/' + ITSInstance.translator.currentTranslatedLanguage,
            '{"'+id+'":{"id":"'+id+'", "value": '+JSON.stringify(textbox)+'}}'
            , function () {}, function () {}, "N","N", undefined, "Y")
        ITSInstance.translator.retranslateInterface();
    };


    ITSTranslationEditorEditor.prototype.downloadCurrentTemplate = function () {
        saveFileLocally(ITSInstance.translator.currentTranslatedLanguage.replace(/[^a-z0-9]/gi, '_').toLowerCase() + ".itrlanguagetemplate", ITSJSONStringify(ITSInstance.translator.translatedStrings));
    };

    ITSTranslationEditorEditor.prototype.uploadCurrentTemplate = function (fileName) {
        loadFileLocally(fileName, this.uploadCurrentTemplate_process.bind(this));
    };

    ITSTranslationEditorEditor.prototype.uploadCurrentTemplate_process = function (fileContents, fileName) {
        console.log(fileName);
        // fire it off to the server
        ITSInstance.genericAjaxUpdate('translations/' + fileName.name.split('.')[0] + "/file",
            fileContents
            , function () {}, function () {}, "N","N", undefined, "N")
    };

    // register the portlet
    ITSInstance.TranslationEditorController = new ITSTranslationEditorEditor();
    ITSInstance.UIController.registerEditor(ITSInstance.TranslationEditorController);

    // translate the portlet
    ITSInstance.translator.translateDiv("#TranslationEditorInterfaceSessionEdit");

    // register the menu items if applicable
    ITSInstance.MessageBus.subscribe("CurrentUser.Loaded", function () {
        if (ITSInstance.users.currentUser.IsTranslator) {
            ITSInstance.UIController.registerMenuItem('#submenuCompaniesLI', "#AdminInterfaceTranslationEditor.EditMenu", ITSInstance.translator.translate("#AdminInterfaceTranslationEditorEditor.EditMenu", "Edit translated strings"), "fa-language", "ITSRedirectPath(\'TranslationEditor\');");
        }
    }, true);
})()// IIFE