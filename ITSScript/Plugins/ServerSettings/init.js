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
//# sourceURL=ServerSettings/init.js

(function() { // iife to prevent pollution of the global memspace

// add the portlet at the proper place, add portlet.html to AdminInterfacePortlets
    var EditorDiv = $('<div class="container-fluid" id="ServerSettingsInterfaceSessionEdit" style="display: none;">');
    $('#ITSMainDiv').append(EditorDiv);

    $(EditorDiv).load(ITSJavaScriptVersion + '/Plugins/ServerSettings/editor.html', function () {
       // things to do after loading the html
    });

    var ITSServerSettingsEditor = function () {
        this.info = new ITSPortletAndEditorRegistrationInformation('05daf71f-a8c2-4af9-938d-b3316a7baf3d', 'ServerSettings editor', '1.0', 'Copyright (C) 2018-2026 Quopt IT Services B.V.', 'Edit server settings');
        this.path = "ServerSettings";
    };

    ITSServerSettingsEditor.prototype.init=function () {
    };

    ITSServerSettingsEditor.prototype.hide= function () {
        $('#ServerSettingsInterfaceSessionEdit').hide();
    };

    ITSServerSettingsEditor.prototype.show=function () {
        $('#NavbarsAdmin').show();
        $('#NavbarsAdmin').visibility = 'visible';
        $('#NavBarsFooter').show();
        $('#ServerSettingsInterfaceSessionEdit').show();
        ITSInstance.UIController.initNavBar();

        this.emailPar = "";
        this.maxNumberOfConsultants = "";
        this.SMTP_Sender = "";
        this.SMTP_Server = "";
        this.SMTP_Port = "";
        this.SMTP_UseTLS = "";
        this.SMTP_User = "";
        this.SMTP_Password = "";
        this.Translate_Azure_Key = "";
        this.CopyrightMessage = "";
        this.CompanyName = "";
        this.LOG_HANDLER_BACKUP_COUNT = "";
        this.LOG_LEVEL = "";
        this.MAX_RESULTS_LIMIT = "";
        this.MAX_SCORES_LIMIT = "";
        this.MAX_PLUGINDATA_LIMIT = "";
        this.MAX_CALL_LIMIT = "";
        this.PAYPAL_ENVIRONMENT = "";
        this.PAYPAL_MERCHANT_ID = "";
        this.PAYPAL_PUBLIC_KEY = "";
        this.PAYPAL_PRIVATE_KEY = "";
        this.PAYPAL_SECRET_KEY = "";
        this.CONTENT_SECURITY_POLICY = "";

        ITSInstance.UIController.showInterfaceAsWaitingOn();

        ITSInstance.JSONAjaxLoader('systemsettings/CreditOrderEMail', this.emailPar, this.mailParLoaded.bind(this), this.ParsLoadedError.bind(this), ITSObject,
            0, 999, "", "N", "Y", "N");
        ITSInstance.JSONAjaxLoader('systemsettings/MAXNUMBEROFCONSULTANTS', this.maxNumberOfConsultants, this.maxConsultantsLoaded.bind(this), this.ParsLoadedError.bind(this), ITSObject,
            0, 999, "", "N", "Y", "N");
        ITSInstance.JSONAjaxLoader('systemsettings/SMTP_SENDER', this.SMTP_Sender,  this.SMTPSenderLoaded.bind(this),this.ParsLoadedError.bind(this), ITSObject,
            0, 999, "", "N", "Y", "N");
        ITSInstance.JSONAjaxLoader('systemsettings/SMTP_SERVER', this.SMTP_Server,  this.SMTPServerLoaded.bind(this), this.ParsLoadedError.bind(this),ITSObject,
            0, 999, "", "N", "Y", "N");
        ITSInstance.JSONAjaxLoader('systemsettings/SMTP_PORT', this.SMTP_Port,  this.SMTPPortLoaded.bind(this), this.ParsLoadedError.bind(this),ITSObject,
            0, 999, "", "N", "Y", "N");
        ITSInstance.JSONAjaxLoader('systemsettings/SMTP_USETLS', this.SMTP_UseTLS,  this.UseTLSLoaded.bind(this),this.ParsLoadedError.bind(this), ITSObject,
            0, 999, "", "N", "Y", "N");
        ITSInstance.JSONAjaxLoader('systemsettings/SMTP_USER', this.SMTP_User,  this.SMTPUserLoaded.bind(this), this.ParsLoadedError.bind(this),ITSObject,
            0, 999, "", "N", "Y", "N");
        ITSInstance.JSONAjaxLoader('systemsettings/SMTP_PASSWORD', this.SMTP_Password,  this.SMTPPasswordLoaded.bind(this), this.ParsLoadedError.bind(this),ITSObject,
            0, 999, "", "N", "Y", "N");
        ITSInstance.JSONAjaxLoader('systemsettings/TRANSLATE_AZURE_KEY', this.Translate_Azure_Key, this.AzureKeyLoaded.bind(this), this.ParsLoadedError.bind(this), ITSObject,
            0, 999, "", "N", "Y", "N");
        ITSInstance.JSONAjaxLoader('systemsettings/COPYRIGHT', this.CopyrightMessage, this.CopyrightLoaded.bind(this), this.ParsLoadedError.bind(this), ITSObject,
            0, 999, "", "N", "Y", "N");
        ITSInstance.JSONAjaxLoader('systemsettings/COMPANYNAME', this.CompanyName, this.CompanyNameLoaded.bind(this), this.ParsLoadedError.bind(this), ITSObject,
            0, 999, "", "N", "Y", "N");
        ITSInstance.JSONAjaxLoader('systemsettings/LOG_HANDLER_BACKUP_COUNT', this.LOG_HANDLER_BACKUP_COUNT, this.LogHandlerBackupCountLoaded.bind(this), this.ParsLoadedError.bind(this), ITSObject,
            0, 999, "", "N", "Y", "N");
        ITSInstance.JSONAjaxLoader('systemsettings/LOG_LEVEL', this.LOG_LEVEL, this.LogLevelLoaded.bind(this), this.ParsLoadedError.bind(this), ITSObject,
            0, 999, "", "N", "Y", "N");

        ITSInstance.JSONAjaxLoader('systemsettings/MAX_RESULTS_LIMIT', this.MAX_RESULTS_LIMIT, this.LogHandlerResultsLimitLoaded.bind(this), this.ParsLoadedError.bind(this), ITSObject,
            0, 999, "", "N", "Y", "N");
        ITSInstance.JSONAjaxLoader('systemsettings/MAX_SCORES_LIMIT', this.MAX_SCORES_LIMIT, this.LogHandlerScoresLimitLoaded.bind(this), this.ParsLoadedError.bind(this), ITSObject,
            0, 999, "", "N", "Y", "N");
        ITSInstance.JSONAjaxLoader('systemsettings/MAX_PLUGINDATA_LIMIT', this.MAX_PLUGINDATA_LIMIT, this.LogHandlerPluginDataLimitLoaded.bind(this), this.ParsLoadedError.bind(this), ITSObject,
            0, 999, "", "N", "Y", "N");
        ITSInstance.JSONAjaxLoader('systemsettings/MAX_CALL_LIMIT', this.MAX_CALL_LIMIT, this.LogHandlerCallLimitLoaded.bind(this), this.ParsLoadedError.bind(this), ITSObject,
            0, 999, "", "N", "Y", "N");

        ITSInstance.JSONAjaxLoader('systemsettings/PAYPAL_ENVIRONMENT', this.PAYPAL_ENVIRONMENT, this.PayPalEnvironmentLoaded.bind(this), this.ParsLoadedError.bind(this), ITSObject,
            0, 999, "", "N", "Y", "N");
        ITSInstance.JSONAjaxLoader('systemsettings/PAYPAL_MERCHANT_ID', this.PAYPAL_MERCHANT_ID, this.PayPalMerchantIdLoaded.bind(this), this.ParsLoadedError.bind(this), ITSObject,
            0, 999, "", "N", "Y", "N");
        ITSInstance.JSONAjaxLoader('systemsettings/PAYPAL_PUBLIC_KEY', this.PAYPAL_PUBLIC_KEY, this.PayPalPublicKeyLoaded.bind(this), this.ParsLoadedError.bind(this), ITSObject,
            0, 999, "", "N", "Y", "N");
        ITSInstance.JSONAjaxLoader('systemsettings/PAYPAL_PRIVATE_KEY', this.PAYPAL_PRIVATE_KEY, this.PayPalPrivateKeyLoaded.bind(this), this.ParsLoadedError.bind(this), ITSObject,
            0, 999, "", "N", "Y", "N");
        ITSInstance.JSONAjaxLoader('systemsettings/PAYPAL_SECRET_KEY', this.PAYPAL_SECRET_KEY, this.PayPalSecretKeyLoaded.bind(this), this.ParsLoadedError.bind(this), ITSObject,
            0, 999, "", "N", "Y", "N");

        ITSInstance.JSONAjaxLoader('systemsettings/CONTENT_SECURITY_POLICY', this.CONTENT_SECURITY_POLICY, this.LogHandlerCSPLoaded.bind(this), this.ParsLoadedError.bind(this), ITSObject,
            0, 999, "", "N", "Y", "N");

        ITSInstance.genericAjaxLoader('version', this.APIVersion, this.APIVersionLoaded.bind(this), this.APIVersionLoaded.bind(this));

        $('#ServerSettingsDiv').children().prop('disabled',true);
        if (ITSInstance.users.currentUser.IsMasterUser) {
            $('#ServerSettingsDiv').children().prop('disabled',false);
        }
    };

    ITSServerSettingsEditor.prototype.PayPalEnvironmentLoaded = function (newValue) {
        this.PAYPAL_ENVIRONMENT = newValue;
        this.ParsLoaded();
    };

    ITSServerSettingsEditor.prototype.PayPalMerchantIdLoaded = function (newValue) {
        this.PAYPAL_MERCHANT_ID = newValue;
        this.ParsLoaded();
    };

    ITSServerSettingsEditor.prototype.PayPalPublicKeyLoaded = function (newValue) {
        this.PAYPAL_PUBLIC_KEY = newValue;
        this.ParsLoaded();
    };

    ITSServerSettingsEditor.prototype.PayPalPrivateKeyLoaded = function (newValue) {
        this.PAYPAL_PRIVATE_KEY = newValue;
        this.ParsLoaded();
    };

    ITSServerSettingsEditor.prototype.PayPalSecretKeyLoaded = function (newValue) {
        this.PAYPAL_SECRET_KEY = newValue;
        this.ParsLoaded();
    };

    ITSServerSettingsEditor.prototype.APIVersionLoaded = function (newValue) {
        $('#ServerSettingsActions-version-label').text( newValue);
    };

    ITSServerSettingsEditor.prototype.mailParLoaded = function (newValue) {
        this.emailPar = newValue;
        this.ParsLoaded();
    };

    ITSServerSettingsEditor.prototype.maxConsultantsLoaded = function (newValue) {
        this.maxNumberOfConsultants = newValue;
        this.ParsLoaded();
    };

    ITSServerSettingsEditor.prototype.SMTPSenderLoaded = function (newValue) {
        this.SMTP_Sender = newValue;
        this.ParsLoaded();
    };

    ITSServerSettingsEditor.prototype.SMTPServerLoaded = function (newValue) {
        this.SMTP_Server = newValue;
        this.ParsLoaded();
    };

    ITSServerSettingsEditor.prototype.SMTPPortLoaded = function (newValue) {
        this.SMTP_Port = newValue;
        this.ParsLoaded();
    };

    ITSServerSettingsEditor.prototype.UseTLSLoaded = function (newValue) {
        this.SMTP_UseTLS = newValue;
        this.ParsLoaded();
    };

    ITSServerSettingsEditor.prototype.SMTPUserLoaded = function (newValue) {
        this.SMTP_User = newValue;
        this.ParsLoaded();
    };

    ITSServerSettingsEditor.prototype.SMTPPasswordLoaded = function (newValue) {
        this.SMTP_Password = newValue;
        this.ParsLoaded();
    };

    ITSServerSettingsEditor.prototype.AzureKeyLoaded = function (newValue) {
        this.Translate_Azure_Key = newValue;
        this.ParsLoaded();
    };

    ITSServerSettingsEditor.prototype.CopyrightLoaded = function (newValue) {
        this.CopyrightMessage = newValue;
        this.ParsLoaded();
    };

    ITSServerSettingsEditor.prototype.CompanyNameLoaded = function (newValue) {
        this.CompanyName = newValue;
        this.ParsLoaded();
    };

    ITSServerSettingsEditor.prototype.LogHandlerBackupCountLoaded = function (newValue) {
        this.LOG_HANDLER_BACKUP_COUNT = newValue;
        this.ParsLoaded();
    };

    ITSServerSettingsEditor.prototype.LogLevelLoaded = function (newValue) {
        this.LOG_LEVEL = newValue;
        this.ParsLoaded();
    };

    ITSServerSettingsEditor.prototype.LogHandlerResultsLimitLoaded = function (newValue) {
        this.MAX_RESULTS_LIMIT = newValue;
        this.ParsLoaded();
    };

    ITSServerSettingsEditor.prototype.LogHandlerScoresLimitLoaded = function (newValue) {
        this.MAX_SCORES_LIMIT = newValue;
        this.ParsLoaded();
    };

    ITSServerSettingsEditor.prototype.LogHandlerPluginDataLimitLoaded = function (newValue) {
        this.MAX_PLUGINDATA_LIMIT = newValue;
        this.ParsLoaded();
    };

    ITSServerSettingsEditor.prototype.LogHandlerCallLimitLoaded = function (newValue) {
        this.MAX_CALL_LIMIT = newValue;
        this.ParsLoaded();
    };

    ITSServerSettingsEditor.prototype.LogHandlerCSPLoaded = function (newValue) {
        this.CONTENT_SECURITY_POLICY = newValue;
        this.ParsLoaded();
    };

    ITSServerSettingsEditor.prototype.ParsLoaded = function () {
        ITSInstance.UIController.showInterfaceAsWaitingOff();
        $('#ServerSettingsOrderByMailAddress').val(this.emailPar);

        $('#ServerSettingsDiv-SMTPSender-val').val(this.SMTP_Sender);
        $('#ServerSettingsDiv-SMTPServer-val').val(this.SMTP_Server);
        $('#ServerSettingsDiv-SMTPPort-val').val(this.SMTP_Port);
        $('#ServerSettingsDiv-SMTPUseTLS-val').val(this.SMTP_UseTLS);
        $('#ServerSettingsDiv-SMTPUser-val').val(this.SMTP_User);
        $('#ServerSettingsDiv-SMTPPassword-val').val(this.SMTP_Password);

        $('#ServerSettingsDiv-TranslateKey-val').val(this.Translate_Azure_Key);

        $('#ServerSettingsDiv-LegalCopyright-val').val(this.CopyrightMessage);
        $('#ServerSettingsDiv-CompanyName-val').val(this.CompanyName);

        $('#ServerSettingsDiv-MaxNumberOfConsulants-val').val(this.maxNumberOfConsultants);

        $('#ServerSettingsDiv-Logging-val').val(this.LOG_HANDLER_BACKUP_COUNT);
        // empty or unknown means INFO in the API (CHG-006)
        var logLevel = String(this.LOG_LEVEL || '').trim().toUpperCase();
        $('#ServerSettingsDiv-LogLevel-val').val(['DEBUG', 'INFO', 'WARNING', 'ERROR'].indexOf(logLevel) >= 0 ? logLevel : 'INFO');

        $('#ServerSettingsDiv-CallRateLimit-val').val(this.MAX_CALL_LIMIT);
        $('#ServerSettingsDiv-ResultsLengthLimit-val').val(this.MAX_RESULTS_LIMIT);
        $('#ServerSettingsDiv-ScoresLengthLimit-val').val(this.MAX_SCORES_LIMIT);
        $('#ServerSettingsDiv-PluginDataLengthLimit-val').val(this.MAX_PLUGINDATA_LIMIT);

        $('#ServerSettingsDiv-PayPalEnvironment-val').val(this.PAYPAL_ENVIRONMENT);
        $('#ServerSettingsDiv-PayPalMerchantId-val').val(this.PAYPAL_MERCHANT_ID);
        $('#ServerSettingsDiv-PayPalPublicKey-val').val(this.PAYPAL_PUBLIC_KEY);
        $('#ServerSettingsDiv-PayPalPrivateKey-val').val(this.PAYPAL_PRIVATE_KEY);
        $('#ServerSettingsDiv-PayPalSecretKey-val').val(this.PAYPAL_SECRET_KEY);

        $('#ServerSettingsDiv-PluginCSP-val').val(this.CONTENT_SECURITY_POLICY);
    };

    ITSServerSettingsEditor.prototype.ParsLoadedError = function (xhr) {
        ITSInstance.UIController.showInterfaceAsWaitingOff();
        if (xhr.status != 404) {
            ITSInstance.UIController.showError("ITSServerSettingsEditor.ParsLoadError", "The server settings could not be loaded at this moment.", '',
                'window.history.back();');
        }
    };

    ITSServerSettingsEditor.prototype.changeCreditOrderEMailParameter = function (newVal) {
        if ($('#ServerSettingsDiv-SMTPUser-val').is(":visible"))  ITSInstance.genericAjaxUpdate('systemsettings/CreditOrderEMail', newVal, function () {}, function () {}, "Y","N");
    };
    ITSServerSettingsEditor.prototype.changeMaxNumberOfConsulantsParameter= function (newVal) {
        if ($('#ServerSettingsDiv-SMTPUser-val').is(":visible"))  ITSInstance.genericAjaxUpdate('systemsettings/MAXNUMBEROFCONSULTANTS', newVal, function () {}, function () {}, "Y","N");
    };
    ITSServerSettingsEditor.prototype.changeTranslateKeyParameter= function (newVal) {
        if ($('#ServerSettingsDiv-SMTPUser-val').is(":visible"))  ITSInstance.genericAjaxUpdate('systemsettings/TRANSLATE_AZURE_KEY', newVal, function () {}, function () {}, "Y","N");
    };
    ITSServerSettingsEditor.prototype.changeSMTPPasswordParameter= function (newVal) {
        if ($('#ServerSettingsDiv-SMTPUser-val').is(":visible"))  ITSInstance.genericAjaxUpdate('systemsettings/SMTP_PASSWORD', newVal, function () {}, function () {}, "Y","N");
    };
    ITSServerSettingsEditor.prototype.changeSMTPUserParameter= function (newVal) {
        if ($('#ServerSettingsDiv-SMTPUser-val').is(":visible"))  ITSInstance.genericAjaxUpdate('systemsettings/SMTP_USER', newVal, function () {}, function () {}, "Y","N");
    };
    ITSServerSettingsEditor.prototype.changeSMTPUseTLSParameter= function (newVal) {
        if ($('#ServerSettingsDiv-SMTPUser-val').is(":visible"))  ITSInstance.genericAjaxUpdate('systemsettings/SMTP_USETLS', newVal, function () {}, function () {}, "Y","N");
    };
    ITSServerSettingsEditor.prototype.changeSMTPPortParameter= function (newVal) {
        if ($('#ServerSettingsDiv-SMTPUser-val').is(":visible"))  ITSInstance.genericAjaxUpdate('systemsettings/SMTP_PORT', newVal, function () {}, function () {}, "Y","N");
    };
    ITSServerSettingsEditor.prototype.changeSMTPServerParameter= function (newVal) {
        if ($('#ServerSettingsDiv-SMTPUser-val').is(":visible"))  ITSInstance.genericAjaxUpdate('systemsettings/SMTP_SERVER', newVal, function () {}, function () {}, "Y","N");
    };
    ITSServerSettingsEditor.prototype.changeSMTPSenderParameter= function (newVal) {
        if ($('#ServerSettingsDiv-SMTPUser-val').is(":visible"))  ITSInstance.genericAjaxUpdate('systemsettings/SMTP_SENDER', newVal, function () {}, function () {}, "Y","N");
    };
    ITSServerSettingsEditor.prototype.changeCopyrightParameter= function (newVal) {
        if ($('#ServerSettingsDiv-SMTPUser-val').is(":visible"))  ITSInstance.genericAjaxUpdate('systemsettings/COPYRIGHT', newVal, function () {}, function () {}, "Y","N");
        setTimeout(1000,getCopyrightMessage);
    };
    ITSServerSettingsEditor.prototype.changeCompanyNameParameter= function (newVal) {
        if ($('#ServerSettingsDiv-SMTPUser-val').is(":visible"))  ITSInstance.genericAjaxUpdate('systemsettings/COMPANYNAME', newVal, function () {}, function () {}, "Y","N");
        setTimeout(1000,getCopyrightMessage);
    };
    ITSServerSettingsEditor.prototype.changeHistoricLogFilesParameter = function (newVal){
        if ($('#ServerSettingsDiv-SMTPUser-val').is(":visible"))  ITSInstance.genericAjaxUpdate('systemsettings/LOG_HANDLER_BACKUP_COUNT', newVal, function () {}, function () {}, "Y","N");
    };
    ITSServerSettingsEditor.prototype.changeLogLevelParameter = function (newVal){
        if ($('#ServerSettingsDiv-LogLevel-val').is(":visible"))  ITSInstance.genericAjaxUpdate('systemsettings/LOG_LEVEL', newVal, function () {}, function () {}, "Y","N");
    };
    ITSServerSettingsEditor.prototype.changeCallRateLimitParameter = function (newVal){
        if ($('#ServerSettingsDiv-CallRateLimit-val').is(":visible"))  ITSInstance.genericAjaxUpdate('systemsettings/MAX_CALL_LIMIT', newVal, function () {}, function () {}, "Y","N");
    };
    ITSServerSettingsEditor.prototype.changeResultsLengthLimitParameter = function (newVal){
        if ($('#ServerSettingsDiv-ResultsLengthLimit-val').is(":visible"))  ITSInstance.genericAjaxUpdate('systemsettings/MAX_RESULTS_LIMIT', newVal, function () {}, function () {}, "Y","N");
    };
    ITSServerSettingsEditor.prototype.changeScoresLengthLimitParameter = function (newVal){
        if ($('#ServerSettingsDiv-ScoresLengthLimit-val').is(":visible"))  ITSInstance.genericAjaxUpdate('systemsettings/MAX_SCORES_LIMIT', newVal, function () {}, function () {}, "Y","N");
    };
    ITSServerSettingsEditor.prototype.changePluginDataLengthLimitParameter = function (newVal){
        if ($('#ServerSettingsDiv-PluginDataLengthLimit-val').is(":visible"))  ITSInstance.genericAjaxUpdate('systemsettings/MAX_PLUGINDATA_LIMIT', newVal, function () {}, function () {}, "Y","N");
    };
    ITSServerSettingsEditor.prototype.changePayPalEnvironmentParameter = function (newVal){
        if ($('#ServerSettingsDiv-PayPalEnvironment-val').is(":visible"))  ITSInstance.genericAjaxUpdate('systemsettings/PAYPAL_ENVIRONMENT', newVal, function () {}, function () {}, "Y","N");
    };
    ITSServerSettingsEditor.prototype.changePayPalMerchantIdParameter = function (newVal){
        if ($('#ServerSettingsDiv-PayPalMerchantId-val').is(":visible"))  ITSInstance.genericAjaxUpdate('systemsettings/PAYPAL_MERCHANT_ID', newVal, function () {}, function () {}, "Y","N");
    };
    ITSServerSettingsEditor.prototype.changePayPalPublicKeyParameter = function (newVal){
        if ($('#ServerSettingsDiv-PayPalPublicKey').is(":visible"))  ITSInstance.genericAjaxUpdate('systemsettings/PAYPAL_PUBLIC_KEY', newVal, function () {}, function () {}, "Y","N");
    };
    ITSServerSettingsEditor.prototype.changePayPalPrivateKeyParameter = function (newVal){
        if ($('#ServerSettingsDiv-PayPalPrivateKey-val').is(":visible"))  ITSInstance.genericAjaxUpdate('systemsettings/PAYPAL_PRIVATE_KEY', newVal, function () {}, function () {}, "Y","N");
    };
    ITSServerSettingsEditor.prototype.changePayPalSecretKeyParameter = function (newVal){
        if ($('#ServerSettingsDiv-PayPalSecretKey-val').is(":visible"))  ITSInstance.genericAjaxUpdate('systemsettings/PAYPAL_SECRET_KEY', newVal, function () {}, function () {}, "Y","N");
    };
    ITSServerSettingsEditor.prototype.changePluginCSPParameter = function (newVal){
        if ($('#ServerSettingsDiv-PluginCSP-val').is(":visible"))  ITSInstance.genericAjaxUpdate('systemsettings/CONTENT_SECURITY_POLICY', newVal, function () {}, function () {}, "Y","N");
    };

    ITSServerSettingsEditor.prototype.restartServer = function () {
        ITSInstance.genericAjaxUpdate('installpublics/itr-stop', "{}", function (){}, function (){});
        ITSInstance.UIController.showInterfaceAsWaitingOn();
        setTimeout( function () { location.reload(true); }, 30000);
    };

    ITSServerSettingsEditor.prototype.clearServerCache = function () {
        ITSInstance.genericAjaxUpdate('cache/clear', "{}", function (){}, function (){});
    };

    // register the portlet
    ITSInstance.ServerSettingsController = new ITSServerSettingsEditor();
    ITSInstance.UIController.registerEditor(ITSInstance.ServerSettingsController);

    // translate the portlet
    ITSInstance.translator.translateDiv("#ServerSettingsInterfaceSessionEdit");

    // register the menu items if applicable
    ITSInstance.MessageBus.subscribe("CurrentUser.Loaded", function () {
        if (ITSInstance.users.currentUser.IsMasterUser) {
            ITSInstance.UIController.registerMenuItem('#submenuCompaniesLI', "#ServerSettingsController.Menu", ITSInstance.translator.translate("#ServerSettingsController.Menu", "Server settings"), "fa-wrench", "ITSRedirectPath(\'ServerSettings\');");
        }
    }, true);
})()// IIFE