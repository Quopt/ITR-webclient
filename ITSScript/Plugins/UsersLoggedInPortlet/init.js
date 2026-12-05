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
//# sourceURL=UsersLoggedInPortlet/init.js

(function() { // iife to prevent pollution of the global memspace

    $.get(ITSJavaScriptVersion + '/Plugins/UsersLoggedInPortlet/portlet.html', function (htmlLoaded) {
        var ITSPortletLoggedInUsers = {
            info: new ITSPortletAndEditorRegistrationInformation('7b0e7c93-0269-48ef-a26f-e26f839766bf', 'Users logged in portlet', '1.0', 'Copyright (C) 2018-2026 Quopt IT Services B.V.', 'Shows the latest logged in users and allows jumping to the logged in users audit trail.'),
            defaultShowOrder : 121,
            html: htmlLoaded,
            addToInterface : function () {
                AdminInterfaceInviteUserMngtDiv = $('<div class="col-md-4" id="AdminInterfaceInviteUserMngt" style="display:none">');
                $('#AdminInterfacePortlets').append(AdminInterfaceInviteUserMngtDiv);
                $('#AdminInterfaceInviteUserMngt').append(this.html);
            },
            afterOfficeLogin: function () {
                ITSLogger.logMessage(logLevel.INFO,'Init portlet last logged in users');
                ITSInstance.portletLoggedInUsers.objectsToShow.length = 0;
            },
            init_after_load : function () {
                ITSInstance.portletLoggedInUsers.objectsToShow = [];
                ITSInstance.genericAjaxLoader(
                    'logins',
                    ITSInstance.portletLoggedInUsers.objectsToShow,
                    ITSInstance.portletLoggedInUsers.loadSuccess,
                    ITSInstance.portletLoggedInUsers.loadError,
                    ITSInstance.portletLoggedInUsers.newObject,
                    0,
                    4,
                    'LastLoginDateTime desc'
                );
            },
            loadSuccess: function () {
                ITSLogger.logMessage(logLevel.INFO,'Portlet last logged in users loaded');
                $('#AdminInterfaceInviteUserMngtTable tr').remove();
                for (i = 0; i < Math.min(3,ITSInstance.portletLoggedInUsers.objectsToShow.length); i++) {
                    $('#AdminInterfaceInviteUserMngtTable').append('<tr><td>' + ITSInstance.portletLoggedInUsers.objectsToShow[i].Email + '&nbsp;<small>(' + ITSInstance.portletLoggedInUsers.objectsToShow[i].UserName + ')</small></td></tr>');
                }
            },
            loadError: function () {
                ITSLogger.logMessage(logLevel.INFO,'Portlet loading last logged in users generated an error');
            },
            newObject: function () {
                newObj = Object.create(ITSUser);
                ITSInstance.portletLoggedInUsers.objectsToShow[ITSInstance.portletLoggedInUsers.objectsToShow.length] = newObj;
                return newObj;
            },
            reload: function () {
                setTimeout(ITSInstance.portletLoggedInUsers.reload, 300000);
            },
            objectsToShow: [],
            hide: function () {
                $("#AdminInterfaceInviteUserMngt").css("display", "none");
                $('#AdminInterfaceInviteUserMngt').hide();
            },
            show: function () {
                $("#AdminInterfaceInviteUserMngt").css("display", "block");
                $('#AdminInterfaceInviteUserMngt').show();
            },
        }

        // register the portlet
        ITSInstance.portletLoggedInUsers = Object.create(ITSPortletLoggedInUsers);
        ITSInstance.UIController.registerPortlet(ITSInstance.portletLoggedInUsers);
        ITSInstance.MessageBus.subscribe("CurrentUser.Loaded", function () {
            if ( (ITSInstance.users.currentUser.IsOrganisationSupervisor) || (ITSInstance.users.currentUser.IsMasterUser) ) {
                setTimeout(ITSInstance.portletLoggedInUsers.show,1000);
                ITSInstance.portletLoggedInUsers.init_after_load();
                ITSInstance.MessageBus.subscribe("CurrentCompany.Refreshed", ITSInstance.portletLoggedInUsers.init_after_load.bind(ITSInstance.portletLoggedInUsers) );
            }

            // check if the current user's password has expired. If so redirect them to the password reset screen
            if ( (ITSInstance.ITRSessionType == "office") && (getUrlParameterValue('Path') != "PasswordReset")) {
                if (ITSInstance.users.currentUser.PasswordExpirationDate < new Date()) {
                    ITSInstance.UIController.showWarning("passwordExpired", "Your password has expired. Please change your password now.", "", "ITSRedirectPath('ResetPassword');" )
                }
            }
            ITSInstance.translator.retranslateInterface();
        }, true);

        // make sure the list is reloaded every 5 minutes
        setTimeout(ITSInstance.portletLoggedInUsers.reload, 300000);
    })

})() // iife