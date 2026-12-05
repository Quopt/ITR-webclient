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
//# sourceURL=SessionNewPortlet/init.js

(function() { // iife to prevent pollution of the global memspace

    $.get(ITSJavaScriptVersion + '/Plugins/SessionNewPortlet/portlet.html', function (htmlLoaded) {
        var ITSPortletInviteNewCandidate = {
            info: new ITSPortletAndEditorRegistrationInformation('d922f006-de57-4d2b-b5cc-ec76f0991ccb', 'New session portlet', '1.0', 'Copyright (C) 2018-2026 Quopt IT Services B.V.', 'Allows from the switchboard to easily jump into the create new session editor.'),
            defaultShowOrder : 1,
            html: htmlLoaded,
            addToInterface : function () {
                AdminInterfaceNewSessionPortletDiv = $('<div class="col-md-4" id="AdminInterfaceInviteNewCandidate">');
                $('#AdminInterfacePortlets').append(AdminInterfaceNewSessionPortletDiv);
                $('#AdminInterfaceInviteNewCandidate').append(this.html);
                $('#AdminInterfaceInviteNewCandidate').hide();

            },
            afterOfficeLogin: function () {
                ITSLogger.logMessage(logLevel.INFO,'Init portlet invite new candidate');
                ITSInstance.batteries.loadAvailableBatteries(function () {}, function () {});
                ITSInstance.tests.loadAvailableTests(function () {},function () {});
            },
            hide: function () {
                $('#AdminInterfaceInviteNewCandidate').hide();
            },
            show: function () {
                $('#AdminInterfaceInviteNewCandidate').show();
            },
        }

        // register the portlet
        ITSInstance.portletInviteNewCandidate = Object.create(ITSPortletInviteNewCandidate);
        ITSInstance.UIController.registerPortlet(ITSInstance.portletInviteNewCandidate);

        //show the portlet
        ITSInstance.MessageBus.subscribe("CurrentUser.Loaded", function () {
            if (ITSInstance.users.currentUser.HasTestingOfficeAccess) {
                setTimeout(function() { $('#AdminInterfaceInviteNewCandidate').show(); }, 1000);
            } else {
                setTimeout(function() { $('#AdminInterfaceInviteNewCandidate').hide(); }, 1000);
            }
        }, true);

        $('#AdminInterfaceInviteNewCandidateInputUsername').keypress(function (e) {
            if (e.which == '13') {
                $('#AdminInterfaceInviteNewCandidateButton').click();
            }
        });

    })

})() // iife