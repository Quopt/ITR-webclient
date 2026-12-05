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
//# sourceURL=CreditsUsedListerServer/init.js

(function() { // iife to prevent pollution of the global memspace

// add the portlet at the proper place, add portlet.html to AdminInterfacePortlets
    var EditorDiv = $('<div class="container-fluid" id="CreditsUsedListerServerInterfaceSessionEdit" style="display: none;">');
    $('#ITSMainDiv').append(EditorDiv);

    $(EditorDiv).load(ITSJavaScriptVersion + '/Plugins/CreditsUsedListerServer/editor.html', function () {
       // things to do after loading the html
    });

    var ITSCreditsUsedListerServerEditor = function () {
        this.info = new ITSPortletAndEditorRegistrationInformation('ca725875-1dd6-4aa0-ae16-c4c584a11627', 'CreditsUsedListerServer editor', '1.0', 'Copyright (C) 2018-2026 Quopt IT Services B.V.', 'List the credits that are used by the system');
        this.path = "CreditsUsedListerServer";

        this.tablePart1 = "  <table notranslate class=\"table col-12 table-responsive w-100 d-block d-md-table\">" +
            "  <thead>" +
            "<tr><th colspan='6' class='text-right text-nowrap'>" +
            "<button type=\"button\" class=\"btn-xs btn-success\" onclick='ITSInstance.CreditsUsedListerServerController.search("+ (new Date().getFullYear()-2) +");'>" + (new Date().getFullYear()-2) +
            "</button>" +
            "<button type=\"button\" class=\"btn-xs btn-success\" onclick='ITSInstance.CreditsUsedListerServerController.search("+(new Date().getFullYear()-1)+");'>" + (new Date().getFullYear()-1) +
            "</button>" +
            "<button type=\"button\" class=\"btn-xs btn-success\" onclick='ITSInstance.CreditsUsedListerServerController.search("+(new Date().getFullYear())+");'>" + (new Date().getFullYear()) +
            "</button></th></tr>" +
            "  <tr>" +
            "   <th scope=\"col\">#</th>" +
            "   <th id=\"ITSCreditsUsedListerServerEditor_Year\" scope=\"col\">Usage year</th>" +
            "   <th id=\"ITSCreditsUsedListerServerEditor_Month\" scope=\"col\">Usage month</th>" +
            "   <th id=\"ITSCreditsUsedListerServerEditor_InvoiceCode\" scope=\"col\">Invoice code</th>" +
            "   <th id=\"ITSCreditsUsedListerServerEditor_TotalTicks\" scope=\"col\">Ticks used</th>" +
            "   <th id=\"ITSCreditsUsedListerServerEditor_UsedCount\" scope=\"col\">Times used</th>" +
            "   <th id=\"ITSCreditsUsedListerServerEditor_Currency\" scope=\"col\">Currency</th>" +
            "   <th id=\"ITSCreditsUsedListerServerEditor_TotalAmount\" scope=\"col\">Amount</th>" +
            "   <th id=\"ITSCreditsUsedListerServerEditor_CompanyName\" scope=\"col\">Used for company</th>" +
            "   <th scope=\"col\"></th>" +
            "  </tr>" +
            "  </thead>" +
            "  <tbody>" ;
        this.tablePart2 = "  <tr>" +
            "   <th scope=\"row\">%%NR%%</th>" +
            "   <td><span notranslate'>%%UsageYear%%</span></td>" +
            "   <td><span notranslate'>%%UsageMonth%%</span></td>" +
            "   <td><span notranslate'>%%InvoiceCode%%</span></td>" +
            "   <td><span notranslate'>%%TotalTicks%%</span></td>" +
            "   <td><span notranslate'>%%UsedCount%%</span></td>" +
            "   <td><span notranslate'>%%Currency%%</span></td>" +
            "   <td><span notranslate'>%%Amount%%</span></td>" +
            "   <td><span notranslate'>%%CompanyName%%</span></td>" +
            "  </tr>";
        this.tablePart3 = "</tbody></table>" ;

        this.mUsageYear = /%%UsageYear%%/g;
        this.mUsageMonth = /%%UsageMonth%%/g;
        this.mNR = /%%NR%%/g;
        this.mInvoiceCode = /%%InvoiceCode%%/g;
        this.mTotalTicks = /%%TotalTicks%%/g;
        this.mUsedCount = /%%UsedCount%%/g;
        this.mCurrency = /%%Currency%%/g;
        this.mAmount = /%%Amount%%/g;
        this.mCompanyName = /%%CompanyName%%/g;

    };

    ITSCreditsUsedListerServerEditor.prototype.init=function () {
    };

    ITSCreditsUsedListerServerEditor.prototype.hide= function () {
        $('#CreditsUsedListerServerInterfaceSessionEdit').hide();
    };

    ITSCreditsUsedListerServerEditor.prototype.show=function () {
        $('#NavbarsAdmin').show();
        $('#NavbarsAdmin').visibility = 'visible';
        $('#NavBarsFooter').show();
        $('#CreditsUsedListerServerInterfaceSessionEdit').show();
        ITSInstance.UIController.initNavBar();

        if ((!this.alreadyLoaded) || (this.alreadyLoaded != document.URL)) {
            this.currentPage = 0;

            if (typeof this.year == "undefined") { this.year = new Date().getFullYear(); }
            this.sortField = "UsageDateTime desc";
            this.archived = "N"; // N No Y Yes

            // fields to show in the list for a session : Description, StartedAt, EndedAt, AllowedStartDateTime, AllowedEndDateTime
            $('#CreditsUsedListerServerTable').empty();
            this.searchField = "";
            this.status = "";

            this.buildFilter(true);
        }
    };


    ITSCreditsUsedListerServerEditor.prototype.buildFilter = function (fireRequest) {
        this.currentPage = 0;
        $('#CreditsUsedListerServerTableFindMoreButton').hide();
        this.waitForSearch = false;
        this.filter = "";

        if (fireRequest) {
            this.fireRequest();
        }
    };

    ITSCreditsUsedListerServerEditor.prototype.fireRequest = function () {
        this.CreditsUsedList = {};
        ITSInstance.UIController.showInterfaceAsWaitingOn();
        ITSInstance.JSONAjaxLoader('creditusagespermonthforall/' + this.year , this.CreditsUsedList, this.listLoaded.bind(this), this.listLoadingFailed.bind(this), 'ITSObject', this.currentPage, 9999,
            this.sortField, this.archived, "N", "Y", this.filter, this.searchField);
    };

    ITSCreditsUsedListerServerEditor.prototype.listLoaded = function () {
        var totalCount = {};
        var lastPeriod = "";
        var totalPrice = 0;
        var totalCurrency = "";
        var totalKey = "";
        var totalCountKey = "";
        var grandTotalPerCurrency = {};

        ITSInstance.UIController.showInterfaceAsWaitingOff();
        if (this.currentPage ==0) {
            // generate table header
            this.generatedTable = this.tablePart1;
        }
        var tempCompany = {} ;

        // generate the records for the returned data
        for (var i=0; i < this.CreditsUsedList.length; i++) {
            // generate total lines for period if required
            if (i == 0) {
                lastPeriod = this.CreditsUsedList[i].year + "-" + this.CreditsUsedList[i].month;
            }
            //console.log(lastPeriod, this.CreditsUsedList[i].year + "-" + this.CreditsUsedList[i].month);
            if (lastPeriod != this.CreditsUsedList[i].year + "-" + this.CreditsUsedList[i].month) {
                this.genTotalLines(totalCount,i-1);
                totalCount = {};
            }
            lastPeriod = this.CreditsUsedList[i].year + "-" + this.CreditsUsedList[i].month;

            // generate the usage line
            var rowText = this.tablePart2;
            rowText = rowText.replace( this.mNR, i + this.currentPage *100 +1 );
            rowText = rowText.replace( this.mUsageYear, this.CreditsUsedList[i].year );
            rowText = rowText.replace( this.mUsageMonth, this.CreditsUsedList[i].month );
            rowText = rowText.replace( this.mInvoiceCode, this.CreditsUsedList[i].InvoiceCode );
            rowText = rowText.replace( this.mTotalTicks, this.CreditsUsedList[i].ticks );
            rowText = rowText.replace( this.mUsedCount, this.CreditsUsedList[i].usedcount );
            rowText = rowText.replace( this.mCompanyName, this.CreditsUsedList[i].CompanyName);

            tempCompany = ITSInstance.companies.findOtherCompanyByID(this.CreditsUsedList[i].ID);
            totalPrice = this.CreditsUsedList[i].ticks;
            totalCurrency = 'ticks';
            totalUsedCount = this.CreditsUsedList[i].usedcount;
            if (typeof tempCompany != "undefined") {
                //console.log(tempCompany);
                rowText = rowText.replace(this.mCurrency, tempCompany.InvoiceCurrency);
                this.CreditsUsedList[i].InvoiceCurrency = tempCompany.InvoiceCurrency;
                totalCurrency = tempCompany.InvoiceCurrency;
                if (typeof tempCompany.PricePerCreditUnit != "undefined") {
                    totalPrice = Number(tempCompany.PricePerCreditUnit) * Number(this.CreditsUsedList[i].ticks);
                    rowText = rowText.replace(this.mAmount, totalPrice);
                }
            }
            this.generatedTable += rowText;

            // keep totals
            totalKey = this.CreditsUsedList[i].InvoiceCode + '.' + totalCurrency;
            totalCountKey = this.CreditsUsedList[i].InvoiceCode + ".count";
            totalCount[totalKey] = typeof totalCount[totalKey] == "undefined" ? totalPrice : totalCount[totalKey] + totalPrice;
            totalCount[totalCountKey] = typeof totalCount[totalCountKey] == "undefined" ? totalUsedCount : totalCount[totalCountKey] + totalUsedCount;
            grandTotalPerCurrency[totalKey] = typeof grandTotalPerCurrency[totalKey] == "undefined" ? totalPrice : grandTotalPerCurrency[totalKey] + totalPrice;
            grandTotalPerCurrency[totalCountKey] = typeof grandTotalPerCurrency[totalCountKey] == "undefined" ? totalUsedCount : grandTotalPerCurrency[totalCountKey] + totalUsedCount;

            totalCountKey = totalCurrency + ".count";
            totalCount[totalCurrency] = typeof totalCount[totalCurrency] == "undefined" ? totalPrice : totalCount[totalCurrency] + totalPrice;
            totalCount[totalCountKey] = typeof totalCount[totalCountKey] == "undefined" ? totalUsedCount : totalCount[totalCountKey] + totalUsedCount;

            totalCountKey = totalCurrency + ".count";
            grandTotalPerCurrency[totalCurrency] = typeof grandTotalPerCurrency[totalCurrency] == "undefined" ? totalPrice : grandTotalPerCurrency[totalCurrency] + totalPrice;
            grandTotalPerCurrency[totalCountKey] = typeof grandTotalPerCurrency[totalCountKey] == "undefined" ? totalUsedCount : grandTotalPerCurrency[totalCountKey] + totalUsedCount;
            totalCount.Period =  typeof totalCount.Period == "undefined" ? totalPrice : totalPrice + totalCount.Period;
        }
        this.genTotalLines(totalCount, this.CreditsUsedList.length-1);
        this.genTotalLines(grandTotalPerCurrency, this.CreditsUsedList.length-1, true);

        // if returned data is less than 100 records then hide the load more button
        $('#CreditsUsedListerServerTableFindMoreButton').hide();
        //if (this.CreditsUsedList.length >= 100) { $('#CreditsUsedListerServerTableFindMoreButton').show(); };

        // replace the div contents with the generated table
        $('#CreditsUsedListerServerTable').empty();
        $('#CreditsUsedListerServerTable').append(this.generatedTable + this.tablePart3);

        ITSInstance.translator.translateDiv("#CreditsUsedListerServerInterfaceSessionEdit");

        //$('#CreditsUsedListerServerTableSearchText').val(this.searchField);
        if (this.setFocusOnSearchField) {
            this.setFocusOnSearchField = false;
        };
        $('#CreditsUsedListerServerTableSearchText').focus();
    };


    ITSCreditsUsedListerServerEditor.prototype.genTotalLines = function (totalCount, i, skipUsageMonth) {
        var table1 ="";
        var table2 = "";
        for (var key in totalCount) {
            if (key != "Period" && !key.endsWith('.count')) {
                var tempRowText = this.tablePart2;
                tempRowText = tempRowText.replace(this.mUsageYear, this.CreditsUsedList[i].year);
                if (!skipUsageMonth) { tempRowText = tempRowText.replace(this.mUsageMonth, this.CreditsUsedList[i].month); }
                else { tempRowText = tempRowText.replace(this.mUsageMonth, ""); }
                tempRowText = tempRowText.replace(this.mInvoiceCode, key);
                tempRowText = tempRowText.replace(this.mAmount, totalCount[key]);
                tempRowText = tempRowText.replace(this.mCurrency, "");
                tempRowText = tempRowText.replace(this.mCompanyName, "");
                tempRowText = tempRowText.replace(this.mTotalTicks, "");
                keywithoutcurrency = key.replace(/\.[^/.]+$/, "");
                if (typeof totalCount[keywithoutcurrency+".count"] != "undefined") {
                tempRowText = tempRowText.replace(this.mUsedCount, totalCount[keywithoutcurrency+".count"]);
                }
                else {
                    tempRowText = tempRowText.replace(this.mUsedCount, "");
                }
                tempRowText = tempRowText.replace(this.mNR, "");
                if (key.length > 3 ) {
                    table1 += tempRowText;
                } else {
                    table2 += tempRowText;
                }
            }
        }
        this.generatedTable += table1 + table2;

        if (typeof totalCount.period != "undefined") {
            var tempRowText = this.tablePart2;
            tempRowText = tempRowText.replace(this.mUsageYear, this.CreditsUsedList[i].year);
            tempRowText = tempRowText.replace(this.mUsageMonth, this.CreditsUsedList[i].month);
            tempRowText = tempRowText.replace(this.mInvoiceCode, '-');
            tempRowText = tempRowText.replace(this.mAmount, totalCount.Period);
            tempRowText = tempRowText.replace(this.mCurrency, "");
            tempRowText = tempRowText.replace(this.mCompanyName, "");
            tempRowText = tempRowText.replace(this.mTotalTicks, "");
            tempRowText = tempRowText.replace(this.mUsedCount, "");
            tempRowText = tempRowText.replace(this.mNR, "");
            this.generatedTable += tempRowText;
        }

        totalCount = {};
        return {key, totalCount, tempRowText};
    }

    ITSCreditsUsedListerServerEditor.prototype.listLoadingFailed = function () {
        ITSInstance.UIController.showInterfaceAsWaitingOff();
        ITSInstance.UIController.showError("ITSCreditsUsedListerServer.LoadListFailed", "The credits usage list could not be loaded at this moment.", '',
            'window.history.back();');
    };

    ITSCreditsUsedListerServerEditor.prototype.search = function (year) {
        this.year = year;
        this.setFocusOnSearchField = true;
        if (!this.waitForSearch) {
            this.waitForSearch = true;
            this.buildFilter(true);
        }
    };

    ITSCreditsUsedListerServerEditor.prototype.findMore = function () {
        this.currentPage++;
        this.fireRequest();
    };

    ITSCreditsUsedListerServerEditor.prototype.download = function () {
        temp = ConvertObjectListToCSV(this.CreditsUsedList, ",", ["CompanyID","ID","SessionID","UserID","dbsource","id"]);
        saveFileLocally("itr_creditsusedserver_download.csv", temp);
    };

    // register the portlet
    ITSInstance.CreditsUsedListerServerController = new ITSCreditsUsedListerServerEditor();
    ITSInstance.UIController.registerEditor(ITSInstance.CreditsUsedListerServerController);

    // translate the portlet
    ITSInstance.translator.translateDiv("#CreditsUsedListerServerInterfaceSessionEdit");

    ITSInstance.UIController.registerEditor(ITSInstance.CreditsUsedListerServerController);

    ITSInstance.MessageBus.subscribe("CurrentUser.Loaded", function () {
        if (ITSInstance.users.currentUser.IsMasterUser) {
            ITSInstance.UIController.registerMenuItem('#submenuCompaniesLI', "#CreditsUserListerServer.ListMenu", ITSInstance.translator.translate("#CreditsUserListerServer.ListMenu", "Credit usage at server level"), "fa-calculator", "ITSRedirectPath(\'CreditsUsedListerServer\');");
        }
    }, true);
})()// IIFE