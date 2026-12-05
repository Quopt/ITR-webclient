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
//# sourceURL=UserPreferencesPortlet/init.js

(function() { // iife to prevent pollution of the global memspace
    $.get(ITSJavaScriptVersion + '/Plugins/UserPreferencesPortlet/portlet.html', function (htmlLoaded) {
        var ITSPortletUserPreferences = {
            info: new ITSPortletAndEditorRegistrationInformation('c3095d24-0382-48cf-b51d-d6018526b184', 'User preferences portlet', '1.0', 'Copyright (C) 2018-2026 Quopt IT Services B.V.', 'Jump to the settings of the current user.'),
            html: htmlLoaded,
            defaultShowOrder : 998,
            addToInterface: function () {
                AdminInterfaceSettingsDiv = $('<div class="col-md-4" id="AdminInterfaceSettings">');
                $('#AdminInterfacePortlets').append(AdminInterfaceSettingsDiv);
                $('#AdminInterfaceSettings').append(this.html);
                $('#AdminInterfaceSettings').hide();
            },
            hide: function () {
                $('#AdminInterfaceSettings').hide();
            },
            show: function () {
                $('#AdminInterfaceSettings').show();
            },
            afterOfficeLogin: function () {
                ITSInstance.portletUserPreferences.loadMenu();
            },
            loadMenu: function () {
                if (ITSInstance.users.currentUser) {
                    $('#AdminInterfaceAdminInterfaceSettingsDropdownButtonItems').empty();
                    var tempButton = "<button class=\"dropdown-item\" id='AdminInterfaceAdminInterfaceSettingsDropdownButtonItemsResetPassword' type=\"button\" onclick='ITSRedirectPath(\"ResetPassword\");'>"+ITSInstance.translator.getTranslatedString('UserPreferencesPortlet', 'ChangePassword', 'Change my password')+"</button>";
                    $('#AdminInterfaceAdminInterfaceSettingsDropdownButtonItems').append(tempButton);
                    if ((ITSInstance.users.currentUser.IsOrganisationSupervisor) || (ITSInstance.users.currentUser.IsMasterUser)) {
                        tempButton = "<button class=\"dropdown-item\" id='AdminInterfaceAdminInterfaceSettingsDropdownButtonItemsManageConsultants' type=\"button\" onclick='ITSRedirectPath(\"ConsultantLister\");'>"+ITSInstance.translator.getTranslatedString('UserPreferencesPortlet', 'ManageConsultants', 'Manage consultants')+"</button>";
                        $('#AdminInterfaceAdminInterfaceSettingsDropdownButtonItems').append(tempButton);
                    }
                    if (ITSInstance.users.currentUser.IsMasterUser) {
                        tempButton = "<button class=\"dropdown-item\" id='AdminInterfaceAdminInterfaceSettingsDropdownButtonItemsManageOrganisations' type=\"button\" onclick='ITSRedirectPath(\"OrganisationLister\");'>"+ITSInstance.translator.getTranslatedString('UserPreferencesPortlet', 'ManageOrganisations', 'Manage organisations')+"</button>";
                        $('#AdminInterfaceAdminInterfaceSettingsDropdownButtonItems').append(tempButton);
                    }
                }
            }
        }

        // register the portlet
        ITSInstance.portletUserPreferences = Object.create(ITSPortletUserPreferences);
        ITSInstance.UIController.registerPortlet(ITSInstance.portletUserPreferences);

        //show the portlet
        ITSInstance.MessageBus.subscribe("CurrentUser.Loaded", function () {
            setTimeout( function () { $('#AdminInterfaceSettings').show(); }, 50);
        }, true);
    })

})() // iife