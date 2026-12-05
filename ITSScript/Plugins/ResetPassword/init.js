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
//# sourceURL=ResetPassword/init.js

(function() { // iife to prevent pollution of the global memspace

// add the portlet at the proper place, add portlet.html to AdminInterfacePortlets
    var EditorDiv = $('<div class="container-fluid" id="ResetPasswordInterfaceSessionEdit" style="display: none;">');
    $('#ITSMainDiv').append(EditorDiv);

    $(EditorDiv).load(ITSJavaScriptVersion + '/Plugins/ResetPassword/editor.html', function () {
       // things to do after loading the html
    });

    var ITSResetPasswordEditor = function () {
        this.info = new ITSPortletAndEditorRegistrationInformation('53af9eaa-15d5-40c3-b5cc-3a835be75e18', 'ResetPassword editor', '1.0', 'Copyright (C) 2018-2026 Quopt IT Services B.V.', 'Reset the password of the consultant');
        this.path = "ResetPassword";
    };

    ITSResetPasswordEditor.prototype.init=function () {
    };

    ITSResetPasswordEditor.prototype.hide= function () {
        $('#ResetPasswordInterfaceSessionEdit').hide();
    };

    ITSResetPasswordEditor.prototype.show=function () {
        $('#NavbarsAdmin').show();
        $('#NavbarsAdmin').visibility = 'visible';
        if (ITSInstance.testTakingController.InTestTaking) $('#NavbarsAdmin').hide();
        $('#NavBarsFooter').show();
        $('#ResetPasswordInterfaceSessionEdit').show();
        ITSInstance.UIController.initNavBar();
    };

    ITSResetPasswordEditor.prototype.resetShowPassword = function(id, me) {
        if($('#'+id+' input').attr("type") == "text"){
            $('#'+id+' input').attr('type', 'password');
            $('#'+ me.id).addClass( "fa-eye-slash" );
            $('#'+ me.id).removeClass( "fa-eye" );
        }else if($('#'+id+' input').attr("type") == "password"){
            $('#'+id+' input').attr('type', 'text');
            $('#'+ me.id).removeClass( "fa-eye-slash" );
            $('#'+ me.id).addClass( "fa-eye" );
        }
    };

    ITSResetPasswordEditor.prototype.saveNewPassword = function () {
        var oldPW = $('#ResetPasswordInterfaceInformationOld').val();
        var newPW = $('#ResetPasswordInterfaceInformationNew1').val();
        var newPW2 = $('#ResetPasswordInterfaceInformationNew2').val();
        var strongRegex = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{10,})");

        if (newPW != newPW2) {
            ITSInstance.UIController.showError('ITSResetPasswordEditor.PasswordsNoMatch', 'The new password and the retyped new password do not match. Please type them again and make sure that the new passwords are the same.');
        } else
        if (!strongRegex.test(newPW)) {
            ITSInstance.UIController.showError('ITSResetPasswordEditor.PasswordTooShort', 'The new password is not good. The password needs to be at least 10 characters long and contain upper and lowercase letters, at least one digit and at least one special character.');
        } else {
            // update the password
            ITSInstance.users.currentUser.resetPassword(oldPW, newPW, function () { ITSInstance.UIController.showInfo('ITSResetPasswordEditor.PasswordOK', 'Your password is successfully updated'); window.history.back(); },
                function () { ITSInstance.UIController.showError('ITSResetPasswordEditor.PasswordNotUpdated', 'The password could not be changed. The old password is not correct. Please retry.'); } )
        }
    };

    // register the portlet
    ITSInstance.ResetPasswordSessionController = new ITSResetPasswordEditor();
    ITSInstance.UIController.registerEditor(ITSInstance.ResetPasswordSessionController);

    // translate the portlet
    ITSInstance.translator.translateDiv("#ResetPasswordInterfaceSessionEdit");

    // register the menu items if applicable
    ITSInstance.MessageBus.subscribe("CurrentUser.Loaded", function () {
        ITSInstance.UIController.registerMenuItem('#submenuSettingsLI', "#ITSResetPasswordEditor.Menu", ITSInstance.translator.translate("#ITSResetPasswordEditor.Menu", "Reset password"), "fa-key", "ITSRedirectPath(\'ResetPassword\');");
    }, true);

})()// IIFE