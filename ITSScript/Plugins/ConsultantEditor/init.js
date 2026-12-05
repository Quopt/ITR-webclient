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

        $('#ConsultantEditorEditAPIKeyDiv').hide();
        $('#ConsultantEditorEditAPIKeyDiv2').hide();
        if (ITSInstance.users.currentUser.IsPasswordManager) {
            $('#ConsultantEditorEditAPIKeyDiv').show();
            $('#ConsultantEditorEditAPIKeyDiv2').show();
        }
    };
    ITSConsultantEditor.prototype.currentUserLoadedError = function () {
        ITSInstance.UIController.showError('ITSConsultantEditor.NotFound', 'This consultant cannot be found.');
        window.history.back();
    };

    ITSConsultantEditor.prototype.save = function () {
        // validations : user name must be set and unique, at least one right should be set
        this.currentConsultant.Password = ""; // do not overwrite password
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
            this.currentConsultant.saveToServer(this.saveOK.bind(this), this.saveError.bind(this));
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
    ITSConsultantEditor.prototype.generateAPIKey= function () {
        this.currentConsultant.APIKey = "" + newGuid() + "-" + newGuid() + "-" + newGuid() + "-" + newGuid();
        $('#ConsultantEditorInterfaceExternalAPIKey').val(this.currentConsultant.APIKey);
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