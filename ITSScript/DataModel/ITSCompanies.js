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

function ITSCompany (uParent) {
    this.myParent = uParent;
    this.ID = newGuid();
    this.CostsPerTestInUnits = 0;
    this.Active = true;
    this.CurrentCreditLevel = 0;
    this.TestTakingDiscount = 0;
    this.YearlyLicenseDiscount = 0;
    this.YearlyLicenseFee = 0;
    this.ConcurrentOpenSessions = 0;
    this.CompanyName = "";
    this.CompanyCountry = "";
    this.InternationalVATNr = "";
    this.InvoiceAddress = "";
    this.MailAddress = "";
    this.VisitingAddress = "";
    this.CompanyLogo = "";
    this.ContactPerson = "";
    this.ContactPhone = "";
    this.ContactEMail = "";
    this.CCEMail = '';
    this.AllowNegativeCredits = false;
    this.NoPublicTests = false;
    this.VATPercentage = "21";
    this.LicenseStartDate = new Date();
    this.LicenseEndDate = new Date(2100,1,1);
    this.InvoiceCurrency = "";
    this.AdministrativeID = "";
    this.MFAEnabled = false;
    this.CreditUsagesPerMonth = [];
    this.PluginData = {};
    this.PluginData.persistentProperties = "*ALL*";
    this.PluginData.ForbiddenPaths ='';
    this.PluginData.Preferences = {};
    this.PluginData.Preferences.SkipResearchQuestions = false;
    this.PluginData.Preferences.EnablePublicSessions = false; // CHG-001: no longer used, replaced by AllowPublicSessions
    this.PluginData.Preferences.EnablePersonalData = false; // CHG-008
    this.PricePerCreditUnit = 0.1;
    // CHG-001: rights and settings of the organisation, changed by master users only
    this.AllowPublicSessions = false;
    this.AllowExternalAPI = false;
    this.MaxOpenSessions = 100; // 0 = no limit
    this.CallbackURL = "";

    this.persistentProperties = [
      'ID','CostsPerTestInUnits','Active','CurrentCreditLevel','TestTakingDiscount','YearlyLicenseDiscount',
        'YearlyLicenseFee','ConcurrentOpenSessions','CompanyName','CompanyCountry',
        'InternationalVATNr','InvoiceAddress','MailAddress','VisitingAddress','CompanyLogo','ContactPerson','ContactPhone',
        'ContactEMail','AllowNegativeCredits','NoPublicTests','VATPercentage','LicenseStartDate','LicenseEndDate',
        'InvoiceCurrency','AdministrativeID', 'CCEMail', 'PluginData', 'MFAEnabled', 'PricePerCreditUnit',
        'AllowPublicSessions', 'AllowExternalAPI', 'MaxOpenSessions', 'CallbackURL'
    ];
    
    this.newCompany = false;
    this.detailsLoaded = false;
}

ITSCompany.prototype.outOfCredits = function() {
    return ((this.CurrentCreditLevel <= 0) && (! this.AllowNegativeCredits));
};
ITSCompany.prototype.getCostsForTest = function(TestCode, DefaultCosts) {
    var tempCosts = DefaultCosts;
    if (typeof this.PluginData.Invoicing != "undefined") {
        if (typeof this.PluginData.Invoicing[TestCode] != "undefined") {
            tempCosts = this.PluginData.Invoicing[TestCode];
        }
    }
    return tempCosts;
};

ITSCompany.prototype.resetCreditUsagesPerMonth = function () {
    this.CreditUsagesPerMonth = [];
};
ITSCompany.prototype.newCreditUsagesPerMonth = function () {
    oldLength = this.CreditUsagesPerMonth.length;
    newObj = new ITSCreditUsagePerMonth(this);
    this.CreditUsagesPerMonth[oldLength] = newObj;
    return newObj;
};
ITSCompany.prototype.reloadCreditUsagesPerMonth = function (creditUsagesLoaded, creditUsagesError) {
    this.resetCreditUsagesPerMonth();

    setTimeout( function () {
        ITSInstance.genericAjaxLoader(
            'creditusagespermonth',
            this.CreditUsagesPerMonth,
            creditUsagesLoaded,
            creditUsagesError,
            function () {
                return this.newCreditUsagesPerMonth(this);
            }.bind(this)
        );
    }.bind(this), 1 );
};

ITSCompany.prototype.loadDetails = function (OnSuccess, OnError) {
    this.loadDetailsOK = OnSuccess;
    this.loadDetailsError = OnError;
    ITSInstance.JSONAjaxLoader('companies/' + this.ID , this,
        this.loadDetailsOK.bind(this), this.loadDetailsError.bind(this));
};
ITSCompany.prototype.loadDetailsOK = function () {
    this.postLoad();
    this.newCompany = false;
    this.detailsLoaded = true;
    this.loadDetailsOK();
};
ITSCompany.prototype.loadDetailsError = function () {
    this.loadDetailsError();
};

ITSCompany.prototype.postLoad = function () {
    this.parseDates();
};

ITSCompany.prototype.parseDates = function () {
    if ($.type(this.LicenseStartDate) === "string") {
        this.LicenseStartDate = convertISOtoDate(this.LicenseStartDate );
    }
    if ($.type(this.LicenseEndDate) === "string") {
        this.LicenseEndDate = convertISOtoDate(this.LicenseEndDate );
    }
};

ITSCompany.prototype.saveToServer = function (OnSuccess, OnError) {
    this.lastSavedJSON = ITSJSONStringify(this);
    ITSInstance.genericAjaxUpdate('companies/' + this.ID, this.lastSavedJSON, OnSuccess, OnError, "N", "Y");
    if (this.newCompany) {
        ITSInstance.MessageBus.publishMessage("Company.Create", this);
    }
    else {
        ITSInstance.MessageBus.publishMessage("Company.Update", this);
    }
    this.newCompany = false;
};

ITSCompany.prototype.deleteFromServer = function (OnSuccess, OnError) {
    ITSInstance.genericAjaxDelete('companies/' + this.ID, OnSuccess, OnError, false, true);
    ITSInstance.MessageBus.publishMessage("Company.Delete", this);
};

function ITSCompanies (sess) {
    this.ITSSession = sess;
    this.currentCompanyAvailable = false;

    this.currentCompany = new ITSCompany(this); // contains information about the current company
};

ITSCompanies.prototype.loadCurrentCompany = function (whenLoaded, onError, refreshOnly ) {
    ITSLogger.logMessage(logLevel.INFO,"loading current company");
    this.currentCompanyLoaded = whenLoaded;
    this.currentCompanyError = onError;
    this.refreshOnly = refreshOnly;
    ITSInstance.genericAjaxLoader('companies/currentcompany', ITSInstance.companies.currentCompany, this.loadCurrentCompanyOK.bind(this), this.loadCurrentCompanyError.bind(this), undefined, undefined, undefined,undefined,undefined,undefined,undefined,undefined,undefined,true);
    // also load the companies this user is allowed to see
    ITSInstance.companies.otherCompanies = [];
    ITSInstance.genericAjaxLoader('logins/currentuser/companies', ITSInstance.companies.otherCompanies,function () {}, function () {}, undefined, -1,99999,
        'CompanyName',"N", "Y", "N" );
};

ITSCompanies.prototype.findOtherCompanyByID = function (CompanyID) {
    for (var i=0; i < ITSInstance.companies.otherCompanies.length; i ++) {
        if (ITSInstance.companies.otherCompanies[i].ID == CompanyID) {
            return ITSInstance.companies.otherCompanies[i];
        }
    }
    return undefined;
};

ITSCompanies.prototype.loadCurrentCompanyOK = function () {
    if (this.currentCompanyLoaded) this.currentCompanyLoaded();
    this.currentCompanyAvailable = true;
    if (this.refreshOnly) {
        ITSInstance.MessageBus.publishMessage("CurrentCompany.Refreshed", this);
    } else {
        ITSInstance.MessageBus.publishMessage("CurrentCompany.Loaded", this);
    }
};

ITSCompanies.prototype.loadCurrentCompanyError = function () {
    if (this.currentCompanyError) this.currentCompanyError();
};

ITSCompanies.prototype.createNewCompany = function () {
    return new ITSCompany(this.ITSSession);
};
