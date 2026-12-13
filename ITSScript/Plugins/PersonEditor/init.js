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
//# sourceURL=PersonEditor/init.js

(function() { // iife to prevent pollution of the global memspace

// add the portlet at the proper place, add portlet.html to AdminInterfacePortlets
    var EditorDiv = $('<div class="container-fluid" id="PersonInterfaceSessionEdit" style="display: none;">');
    $('#ITSMainDiv').append(EditorDiv);

    $(EditorDiv).load(ITSJavaScriptVersion + '/Plugins/PersonEditor/editor.html', function () {
       // things to do after loading the html
    });

    var ITSPersonEditor = function () {
        this.info = new ITSPortletAndEditorRegistrationInformation('27b4271a-c9a0-4af4-a14c-3d83b541d7b1', 'Person editor', '1.0', 'Copyright (C) 2018-2026 Quopt IT Services B.V.', 'Edit and maintain candidate information');
        this.path = "Person";
    };

    ITSPersonEditor.prototype.init=function () {
    };

    ITSPersonEditor.prototype.hide= function () {
        $('#PersonInterfaceSessionEdit').hide();
    };

    ITSPersonEditor.prototype.show=function () {
        if (getUrlParameterValue('PersonID')) {
            $('#NavbarsAdmin').show();
            $('#NavbarsAdmin').visibility = 'visible';
            $('#NavBarsFooter').show();
            $('#PersonInterfaceSessionEdit').show();
            ITSInstance.UIController.initNavBar();

            if ((!this.personID) || (this.personID != getUrlParameterValue('PersonID'))) {
                this.personID = getUrlParameterValue('PersonID');
                ITSInstance.UIController.showInterfaceAsWaitingOn();
                ITSInstance.candidates.loadCurrentCandidate(this.personID, this.personLoaded.bind(this), this.personLoadingFailed.bind(this));
            } else {
                this.personLoaded();
            }
        }
        else // no parameter will not work for this screen
        {
            ITSInstance.UIController.activateScreenPath('Switchboard');
        }
    };

    ITSPersonEditor.prototype.personLoaded=function () {
        $('#PersonInterfaceEditButtonBar_ViewPassword').hide();
        if (ITSInstance.users.currentUser.IsPasswordManager) {
            $('#PersonInterfaceEditButtonBar_ViewPassword').show();
        }

        ITSInstance.UIController.showInterfaceAsWaitingOff();
        // bind the persons data to this interface
        DataBinderTo('PersonInterfaceSessionEdit', ITSInstance.candidates.currentCandidate );
        $('#PersonInterfaceEditSessionEditHeaderEMail').text( ITSInstance.candidates.currentCandidate.EMail );
        showOrHidePersonalData(); // CHG-008
    };

    // CHG-008: put a generated login code in the login field; it is saved with "Save person"
    ITSPersonEditor.prototype.generateLoginCode=function () {
        $('#PersonInterfaceEditSessionCandidateEMail').val(generateLoginCode());
        DataBinderFrom('PersonInterfaceSessionEdit', ITSInstance.candidates.currentCandidate );
    };

    ITSPersonEditor.prototype.personLoadingFailed=function () {
        ITSInstance.UIController.showInterfaceAsWaitingOff();
        ITSInstance.UIController.showError('ITSPersonEditor.LoadingPersonFailed', 'Loading this person failed.', '',
            'ITSInstance.logoutController.logout();');
    };

    ITSPersonEditor.prototype.showSessions=function () {
        ITSRedirectPath("SessionLister&SessionType=0,1001,1002,1003&Status=All&PersonID=" + this.personID);
    };

    ITSPersonEditor.prototype.resetPassword=function () {
        ITSInstance.candidates.currentCandidate.regeneratePassword();
        ITSInstance.candidates.currentCandidate.saveToServer(function () {}, function () {});
        ITSInstance.SessionMailerSessionController.currentPerson = ITSInstance.candidates.currentCandidate;
        ITSInstance.SessionMailerSessionController.currentSession = undefined;
        ITSRedirectPath("SessionMailer&Template=defaultPassword&PersonID=" + this.personID);
    };

    ITSPersonEditor.prototype.viewPassword=function () {
        ITSInstance.candidates.currentCandidate.requestPassword( function( ) {
            ITSInstance.UIController.showInfo('ITSPersonEditorShowPassword', 'The password of this user is : ', ITSInstance.candidates.currentCandidate.Password);
        }, function () {
            ITSInstance.UIController.showError('ITSPersonEditorShowPasswordError', 'The password cannot be shown.') ;
        })
    };

    ITSPersonEditor.prototype.deleteCurrentPersonWarning = function () {
        ITSInstance.UIController.showDialog("ITSPersonEditorDeletePerson","Delete person", "Are you sure you want to delete this person? All related sessions and test information will be permanently deleted !",
            [ {btnCaption : "Yes", btnType : "btn-warning", btnOnClick : "ITSInstance.PersonSessionController.deleteCurrentPerson();"}, {btnCaption : "No"} ]);
    };

    ITSPersonEditor.prototype.deleteCurrentPerson = function () {
        ITSInstance.candidates.currentCandidate.deleteFromServer(function() {},
            function () { ITSInstance.UIController.showError('ITSPersonEditor.DeletePersonFailed', 'The person could not be deleted.');  } );
        setTimeout(this.goBack().bind(this),1000);
    };

    ITSPersonEditor.prototype.goBack = function() {
        window.history.back();
    };

    ITSPersonEditor.prototype.save=function () {
        // check if the email is filled in and unique
        $('#PersonInterfaceEditButtonBar_SaveIcon')[0].outerHTML = "<i id='PersonInterfaceEditButtonBar_SaveIcon' class='fa fa-fw fa-life-ring fa-spin fa-lg'></i>";
        DataBinderFrom('PersonInterfaceSessionEdit', ITSInstance.candidates.currentCandidate );

        if (! isValidDate(ITSInstance.candidates.currentCandidate.BirthDate)) {
            ITSInstance.UIController.showError('ITSPersonEditor.BirthDateError', 'The birthdate is not correct. Please enter a valid date into the birthdate field. ');
        }

        ITSInstance.candidates.currentCandidate.checkForDuplicateLogins(ITSInstance.candidates.currentCandidate.EMail ,this.saveProceed.bind(this),
            function () { $('#PersonInterfaceEditButtonBar_SaveIcon')[0].outerHTML = "<i id='PersonInterfaceEditButtonBar_SaveIcon' class='fa fa-fw fa-thumbs-up'</i>";
                          ITSInstance.UIController.showError('ITSPersonEditor.DuplicatePersonFound', 'This login id is already in use! Please change it to another value or check the archived persons.'); }
            );
    };

    ITSPersonEditor.prototype.saveProceed=function () {
        // save
        DataBinderFrom('PersonInterfaceSessionEdit', ITSInstance.candidates.currentCandidate );
        ITSInstance.candidates.currentCandidate.saveToServer(
            function () { $('#PersonInterfaceEditButtonBar_SaveIcon')[0].outerHTML = "<i id='PersonInterfaceEditButtonBar_SaveIcon' class='fa fa-fw fa-thumbs-up'</i>"; },
            function () { $('#PersonInterfaceEditButtonBar_SaveIcon')[0].outerHTML = "<i id='PersonInterfaceEditButtonBar_SaveIcon' class='fa fa-fw fa-thumbs-up'</i>";
                ITSInstance.UIController.showError('ITSPersonEditor.SavingFailed', 'Saving the person failed.'); }
        );
    };

    // register the portlet
    ITSInstance.PersonSessionController = new ITSPersonEditor();
    ITSInstance.UIController.registerEditor(ITSInstance.PersonSessionController);

    // translate the portlet
    ITSInstance.translator.translateDiv("#PersonInterfaceSessionEdit");

    // register the menu items if applicable

})()// IIFE