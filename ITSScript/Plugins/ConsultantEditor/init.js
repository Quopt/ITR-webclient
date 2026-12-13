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
//# sourceURL=ConsultantEditor/init.js

(function() { // iife to prevent pollution of the global memspace

// add the portlet at the proper place, add portlet.html to AdminInterfacePortlets
    var EditorDiv = $('<div class="container-fluid" id="ConsultantEditorInterfaceSessionEdit" style="display: none;">');
    $('#ITSMainDiv').append(EditorDiv);

    $(EditorDiv).load(ITSJavaScriptVersion + '/Plugins/ConsultantEditor/editor.html', function () {
       // things to do after loading the html
    });

    var ITSConsultantEditor = function () {
        this.info = new ITSPortletAndEditorRegistrationInformation('372097d0-b9fc-48a1-8ba1-b0164de77af7', 'ConsultantEditor editor', '1.0', 'Copyright (C) 2018-2026 Quopt IT Services B.V.', 'Edit a consultant and the consultants rights and settings');
        this.path = "ConsultantEditor";
    };

    ITSConsultantEditor.prototype.init=function () {
    };

    ITSConsultantEditor.prototype.hide= function () {
        $('#ConsultantEditorInterfaceSessionEdit').hide();
    };

    ITSConsultantEditor.prototype.show=function () {
        if (getUrlParameterValue('ConsultantID')) {
            this.ConsultantID = getUrlParameterValue('ConsultantID');
            if (!this.currentConsultant) {
                this.currentConsultant = ITSInstance.users.createNewUser();
            }
            $('#NavbarsAdmin').show();
            $('#NavbarsAdmin').visibility = 'visible';
            $('#NavBarsFooter').show();
            $('#ConsultantEditorInterfaceSessionEdit').show();
            ITSInstance.UIController.initNavBar();

            if ((this.currentConsultant.ID != this.ConsultantID) && (!this.currentConsultant.detailsLoaded)) {
                ITSInstance.UIController.showInterfaceAsWaitingOn();
                this.loadCurrentUser(this.currentUserLoaded.bind(this), this.currentUserLoadedError.bind(this));
            } else {
                this.showCurrentConsultant();
            }

        }
        else // no parameter will not work for this screen
        {
            ITSInstance.UIController.activateScreenPath('Switchboard');
        }
    };

    ITSConsultantEditor.prototype.loadCurrentUser = function () {
        this.currentConsultant.ID = this.ConsultantID;
        this.currentConsultant.loadDetails(this.showCurrentConsultant.bind(this),this.listLoadedError.bind(this));
    };
    ITSConsultantEditor.prototype.listLoadedError = function () {
        ITSInstance.UIController.showInterfaceAsWaitingOff();
        ITSInstance.UIController.showError('ITSConsultantEditor.NotFound', 'This consultant cannot be found.');
        window.history.back();
    };
    ITSConsultantEditor.prototype.showCurrentConsultant = function() {
        ITSInstance.UIController.showInterfaceAsWaitingOff();
        if (this.currentConsultant) {
            this.currentUserLoaded();
            // now show the consultants info by binding it to the form
            if (typeof ITSInstance.ConsultantEditorController.currentConsultant.PluginData["ForbiddenPaths"] == "undefined") {
                ITSInstance.ConsultantEditorController.currentConsultant.PluginData.ForbiddenPaths = '';
            }
            DataBinderTo('ConsultantEditorInterfaceSessionEdit', ITSInstance.ConsultantEditorController.currentConsultant );
            this.showForUserType();
        } else {
            ITSInstance.UIController.showError('ITSConsultantEditor.NotFound', 'This consultant cannot be found.');
            window.history.back();
        }
    };

    ITSConsultantEditor.prototype.currentUserLoaded = function () {
        // hide the roles the user does not have him/herself. You cannot grant roles that you do not have yourself
        if (!ITSInstance.users.currentUser.IsMasterUser) {
            $('#ConsultantEditorInterfaceMasterUserDiv').hide();
            $('#ConsultantEditorInterfaceOrganisationSupervisorDiv').hide();
            $('#ConsultantEditorInterfaceMayOrderCreditsDiv').hide();
            $('#ConsultantEditorInterfaceIsTestAuthorDiv').hide();
            $('#ConsultantEditorInterfaceIsReportAuthorDiv').hide();
            $('#ConsultantEditorInterfaceTestScreenTemplateAuthorDiv').hide();
            $('#ConsultantEditorInterfaceTranslatorDiv').hide();
            $('#ConsultantEditorOfficeHeader').hide();
            $('#ConsultantEditorOffice').hide();
            $('#ConsultantEditorInterfaceMayWorkWithOwnObjectsOnlyDiv').show();
            $('#ConsultantEditorInterfaceMayWorkWithBatteriesOnlyDiv').show();

            if (ITSInstance.users.currentUser.MayOrderCredits) $('#ConsultantEditorInterfaceMayOrderCreditsDiv').show();
            if (ITSInstance.users.currentUser.IsTestAuthor) $('#ConsultantEditorInterfaceIsTestAuthorDiv').show();
            if (ITSInstance.users.currentUser.IsReportAuthor) $('#ConsultantEditorInterfaceIsReportAuthorDiv').show();
            if (ITSInstance.users.currentUser.IsTestScreenTemplateAuthor) $('#ConsultantEditorInterfaceTestScreenTemplateAuthorDiv').show();
            if (ITSInstance.users.currentUser.IsTranslator) $('#ConsultantEditorInterfaceTranslatorDiv').show();
        }

        if (ITSInstance.users.currentUser.IsOrganisationSupervisor || ITSInstance.users.currentUser.IsMasterUser) {
            $('#ConsultantEditorInterfaceOrganisationSupervisorDiv').show();
            $('#ConsultantEditorOfficeHeader').show();
            $('#ConsultantEditorOffice').show();
            $('#ConsultantEditorOfficeTesting')[0].checked = ITSInstance.ConsultantEditorController.currentConsultant.HasTestingOfficeAccess && ! ITSInstance.ConsultantEditorController.currentConsultant.HasEducationalOfficeAccess;
            $('#ConsultantEditorOfficeEducation')[0].checked = !ITSInstance.ConsultantEditorController.currentConsultant.HasTestingOfficeAccess && ITSInstance.ConsultantEditorController.currentConsultant.HasEducationalOfficeAccess;
            $('#ConsultantEditorOfficeAll')[0].checked = ITSInstance.ConsultantEditorController.currentConsultant.HasTestingOfficeAccess && ITSInstance.ConsultantEditorController.currentConsultant.HasEducationalOfficeAccess;
        }

    };

    // CHG-001: the editor per type of user. 1 = consultant (as before), 2 = API user, 3 = public session e-mail address
    ITSConsultantEditor.prototype.userType = function () {
        var userType = parseInt(this.currentConsultant.UserType);
        return (userType == 2 || userType == 3) ? userType : 1;
    };
    ITSConsultantEditor.prototype.showForUserType = function () {
        var userType = this.userType();
        var headers = {
            1: ["#ITSConsultantEditor.HeaderConsultant", "Edit consultant"],
            2: ["#ITSConsultantEditor.HeaderApiUser", "Edit API user"],
            3: ["#ITSConsultantEditor.HeaderPublicSessionAddress", "Edit public session e-mail address"]
        }[userType];
        $('#ConsultantEditorInterfaceHeader').text(ITSInstance.translator.translate(headers[0], headers[1]));
        $('#ConsultantEditorConsultantOnlyBlocks').toggle(userType == 1);
        $('#ConsultantEditorInterfaceVisitingAddressDiv').toggle(userType == 1);
        $('#ConsultantEditorInterfaceRemarksDiv').toggle(userType != 3);
        $('#ConsultantEditorEditButtonBar_ResetPassword').toggle(userType == 1);
        $('#ConsultantEditorEditButtonBar_ShowSessions').toggle(userType != 3);
        $('#ConsultantEditorInterfaceEMailDiv').toggle(userType != 2);
        $('#ConsultantEditorInterfaceClientIDDiv').toggle(userType == 2);
        $('#ConsultantEditorApiSecretHeaderDiv').toggle(userType == 2);
        $('#ConsultantEditorApiSecretDiv').toggle(userType == 2);
        this.closeSecret();
        this.showSecretDate(1);
        this.showSecretDate(2);
    };
    // CHG-001: an API user has two secrets (slot 1 and 2), both valid, so a secret can be replaced without interruption
    ITSConsultantEditor.prototype.secretSuffix = function (slot) {
        return slot == 2 ? "2" : "";
    };
    ITSConsultantEditor.prototype.showSecretDate = function (slot) {
        var secretDate = this.currentConsultant['ApiSecretCreated' + this.secretSuffix(slot)];
        $('#ConsultantEditorInterfaceApiSecretCreated' + this.secretSuffix(slot)).val(secretDate ? convertISOtoITRDate(secretDate) : ITSInstance.translator.translate("#ITSConsultantEditor.NoSecretYet", "No secret generated yet"));
        $('#ConsultantEditorEditButtonBar_DeleteSecret' + slot).toggle(!!secretDate);
    };
    ITSConsultantEditor.prototype.copyToClipboard = function (elementID) {
        try { navigator.clipboard.writeText($(elementID).val()); } catch (err) {}
    };
    ITSConsultantEditor.prototype.secretCall = function (slot, method, onSuccess) {
        // a direct call: the generic update helpers do not pass the answer of the server on
        $.ajax({
            url: ITSInstance.baseURLAPI + 'logins/' + this.currentConsultant.ID + '/apisecret/' + slot,
            headers: {'SessionID': ITSInstance.token.IssuedToken, 'CompanyID': ITSInstance.token.companyID, 'BrowserID': ITSInstance.BrowserID,
                'IncludeMaster': 'N', 'IncludeClient': 'Y', 'ITRLang': ITSLanguage},
            contentType: 'application/json; charset=UTF-8',
            data: '{}',
            type: method,
            timeout: 10000,
            success: onSuccess,
            error: function (xhr, ajaxOptions, thrownError) { this.secretFailed(slot, thrownError, xhr); }.bind(this)
        });
    };
    ITSConsultantEditor.prototype.deleteSecret = function (slot) {
        ITSInstance.UIController.showDialog("ITSConsultantEditor.DeleteSecret", "Delete secret " + slot,
            "Systems that use this secret can no longer use the external API. This cannot be undone.",
            [ {btnCaption : "Yes", btnType : "btn-warning", btnOnClick : "ITSInstance.ConsultantEditorController.deleteSecretConfirmed(" + slot + ");"}, {btnCaption : "No"} ]);
    };
    ITSConsultantEditor.prototype.deleteSecretConfirmed = function (slot) {
        this.secretCall(slot, 'DELETE', function () {
            this.closeSecret();
            this.currentConsultant['ApiSecretCreated' + this.secretSuffix(slot)] = null;
            this.showSecretDate(slot);
        }.bind(this));
    };
    ITSConsultantEditor.prototype.generateSecret = function (slot) {
        slot = (slot == 2) ? 2 : 1;
        // the API user must exist on the server before a secret can be made, so save first
        $('#ConsultantEditorEditButtonBar_GenerateSecretIcon' + this.secretSuffix(slot)).addClass("fa-life-ring fa-spin");
        this.saveUser(function () {
            this.secretCall(slot, 'POST', this.secretGenerated.bind(this, slot));
        }.bind(this), this.secretFailed.bind(this, slot));
    };
    ITSConsultantEditor.prototype.secretGenerated = function (slot, data) {
        $('#ConsultantEditorEditButtonBar_GenerateSecretIcon' + this.secretSuffix(slot)).removeClass("fa-life-ring fa-spin");
        var answer = (typeof data === "string") ? JSON.parse(data) : data;
        $('#ConsultantEditorApiSecretValue').val(answer.ClientSecret);
        $('#ConsultantEditorApiSecretShowDiv').show();
        this.currentConsultant['ApiSecretCreated' + this.secretSuffix(slot)] = new Date().toISOString();
        this.showSecretDate(slot);
    };
    ITSConsultantEditor.prototype.secretFailed = function (slot, thrownError, xhr) {
        $('#ConsultantEditorEditButtonBar_GenerateSecretIcon' + this.secretSuffix(slot)).removeClass("fa-life-ring fa-spin");
        ITSInstance.UIController.showError('ITSConsultantEditor.SecretFailed', 'The secret could not be changed.', xhr ? xhr.responseText : '');
    };
    ITSConsultantEditor.prototype.closeSecret = function () {
        $('#ConsultantEditorApiSecretValue').val('');
        $('#ConsultantEditorApiSecretShowDiv').hide();
    };
    ITSConsultantEditor.prototype.currentUserLoadedError = function () {
        ITSInstance.UIController.showError('ITSConsultantEditor.NotFound', 'This consultant cannot be found.');
        window.history.back();
    };

    ITSConsultantEditor.prototype.save = function () {
        this.saveUser(this.saveOK.bind(this), this.saveError.bind(this));
    };
    ITSConsultantEditor.prototype.saveUser = function (onSaved, onError) {
        var userType = this.userType();
        this.currentConsultant.Password = ""; // do not overwrite password
        if (userType != 1) {
            // CHG-001: API users and public session e-mail addresses have no rights; they live in this organisation only
            if (userType == 2) this.currentConsultant.Email = this.currentConsultant.ID; // the client id
            if (this.currentConsultant.Email.trim() == "") {
                ITSInstance.UIController.showError('ITSConsultantEditor.NoEmail', 'Please enter a login id or email adress');
                return;
            }
            $('#ConsultantEditorEditButtonBar_SaveIcon').addClass("fa-life-ring fa-spin");
            $('#ConsultantEditorEditButtonBar_SaveIcon').removeClass("fa-thumbs-up");
            this.currentConsultant.saveToServer(function () { this.saveOK(); onSaved(); }.bind(this), onError);
            return;
        }
        // CHG-001: a consultant with the address of a public session e-mail address replaces that entry
        // the user list is only loaded when the organisation is refreshed, so load it first when it is not there yet
        if (!ITSInstance.users.listLoaded) {
            ITSInstance.users.loadUsers(this.saveUser.bind(this, onSaved, onError), function () {
                ITSInstance.UIController.showError('ITSConsultantEditor.SaveFailed', 'The consultant could not be saved.');
            });
            return;
        }
        var email = this.currentConsultant.Email.trim().toLowerCase();
        var replacesAddress = false;
        for (var i = 0; i < ITSInstance.users.userList.length; i++) {
            var other = ITSInstance.users.userList[i];
            if (parseInt(other.UserType) == 3 && String(other.Email).trim().toLowerCase() == email && other.ID != this.currentConsultant.ID) replacesAddress = true;
        }
        if (replacesAddress && !this.addressWarningConfirmed) {
            this.pendingSave = [onSaved, onError];
            ITSInstance.UIController.showDialog("ITSConsultantEditor.ReplacesPublicSessionAddress", "Public session e-mail address",
                "This address will be removed from the public session e-mail addresses. Existing public sessions keep mailing it.",
                [ {btnCaption : "Yes", btnType : "btn-warning", btnOnClick : "ITSInstance.ConsultantEditorController.addressWarningConfirmed = true; ITSInstance.ConsultantEditorController.saveUser(ITSInstance.ConsultantEditorController.pendingSave[0], ITSInstance.ConsultantEditorController.pendingSave[1]);"}, {btnCaption : "No"} ]);
            return;
        }
        this.addressWarningConfirmed = false;
        // validations : user name must be set and unique, at least one right should be set
        var RightsCount =  this.currentConsultant.IsMasterUser +
            this.currentConsultant.IsOrganisationSupervisor +
            this.currentConsultant.IsTestAuthor +
            this.currentConsultant.IsReportAuthor +
            this.currentConsultant.IsTestScreenTemplateAuthor +
            this.currentConsultant.IsTranslator +
            this.currentConsultant.MayOrderCredits +
            this.currentConsultant.MayWorkWithBatteriesOnly;

        if (this.currentConsultant.Email.trim() == "") {
            ITSInstance.UIController.showError('ITSConsultantEditor.NoEmail', 'Please enter a login id or email adress');
        } else if (RightsCount == 0) {
            ITSInstance.UIController.showError('ITSConsultantEditor.NoRights', 'You need to grant this user at least one right');
        } else {
            // extract the office rights from the UI
            if ((ITSInstance.users.currentUser.IsOrganisationSupervisor) || (ITSInstance.users.currentUser.IsMasterUser)) {
                this.currentConsultant.HasTestingOfficeAccess = $('#ConsultantEditorOfficeTesting')[0].checked || $('#ConsultantEditorOfficeAll')[0].checked;
                this.currentConsultant.HasEducationalOfficeAccess = $('#ConsultantEditorOfficeEducation')[0].checked || $('#ConsultantEditorOfficeAll')[0].checked;
            }

            $('#ConsultantEditorEditButtonBar_SaveIcon').addClass("fa-life-ring fa-spin");
            $('#ConsultantEditorEditButtonBar_SaveIcon').removeClass("fa-thumbs-up");
            this.currentConsultant.saveToServer(onSaved, onError);
            this.currentConsultant.saveToServerMaster(function(){},function(){});
        }
    };
    ITSConsultantEditor.prototype.saveOK = function () {
        $('#ConsultantEditorEditButtonBar_SaveIcon').removeClass( "fa-life-ring fa-spin" );
        $('#ConsultantEditorEditButtonBar_SaveIcon').addClass( "fa-thumbs-up" );
    };
    ITSConsultantEditor.prototype.saveError = function (thrownError, xhr, ajaxOptions) {
        $('#ConsultantEditorEditButtonBar_SaveIcon').removeClass( "fa-life-ring fa-spin" );
        $('#ConsultantEditorEditButtonBar_SaveIcon').addClass( "fa-thumbs-up" );
        ITSInstance.UIController.showError('ITSConsultantEditor.SaveFailed', 'The consultant could not be saved.', xhr.responseText);
    };
    ITSConsultantEditor.prototype.resetPassword = function () {
        this.currentConsultant.regeneratePassword();
        this.currentConsultant.saveToServer(function () {
            ITSInstance.SessionMailerSessionController.currentSession = undefined;
            ITSInstance.SessionMailerSessionController.currentPerson = undefined;
            ITSInstance.SessionMailerSessionController.currentConsultant = this.currentConsultant;
            ITSRedirectPath("SessionMailer&Template=defaultPasswordConsultant&ConsultantID=" + this.currentConsultant.ID);
        }.bind(this), function (xhr) {
            ITSInstance.UIController.showError('ITSConsultantEditor.SaveFailed', 'The consultant could not be saved.', xhr.responseText);
        });
    };
    ITSConsultantEditor.prototype.showSessions = function () {
        ITSRedirectPath("SessionLister&SessionType=0,1001,1002,1003&Status=All&ConsultantID=" + this.currentConsultant.ID);
    };
    ITSConsultantEditor.prototype.deleteCurrentConsultantWarning = function () {
        ITSInstance.UIController.showDialog("ITSConsultantEditor.Delete","Delete consultant", "Are you sure you want to delete this consultant? Sessions created by this consultant will NOT be deleted.",
            [ {btnCaption : "Yes", btnType : "btn-warning", btnOnClick : "ITSInstance.ConsultantEditorController.deleteCurrentConsultant();"}, {btnCaption : "No"} ]);
    };
    ITSConsultantEditor.prototype.deleteCurrentConsultant = function () {
        this.currentConsultant.deleteFromServer(function() {},
            function () { ITSInstance.UIController.showError('ITSConsultantEditor.DeleteFailed', 'The consultant could not be deleted.');  } );
        setTimeout(this.goBack.bind(this),1000);
    };

    ITSConsultantEditor.prototype.goBack = function() {
        window.history.back();
    };

    // register the portlet
    ITSInstance.ConsultantEditorController = new ITSConsultantEditor();
    ITSInstance.UIController.registerEditor(ITSInstance.ConsultantEditorController);

    // translate the portlet
    ITSInstance.translator.translateDiv("#ConsultantEditorInterfaceSessionEdit");

    // register the menu items if applicable

})()// IIFE