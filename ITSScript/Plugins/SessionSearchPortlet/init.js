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
//# sourceURL=SessionFindPortlet/init.js

(function() { // iife to prevent pollution of the global memspace

    $.get(ITSJavaScriptVersion + '/Plugins/SessionSearchPortlet/portlet.html', function (htmlLoaded) {
        var ITSPortletSessionSearch = {
            info: new ITSPortletAndEditorRegistrationInformation('9695e4f3-a138-42af-b889-16c85c2544fe', 'Session serach portlet', '1.0', 'Copyright (C) 2018-2026 Quopt IT Services B.V.', 'Allows to search in all sessions in the system.'),
            defaultShowOrder : 4,
            html: htmlLoaded,
            addToInterface : function () {
                AdminInterfaceSearchSessionPortletDiv = $('<div class="col-md-4" id="AdminInterfaceSessionSearch">');
                $('#AdminInterfacePortlets').append(AdminInterfaceSearchSessionPortletDiv);
                $('#AdminInterfaceSessionSearch').append(this.html);
                $('#AdminInterfaceSessionSearch').hide();

            },
            afterOfficeLogin: function () {
                ITSLogger.logMessage(logLevel.INFO,'Init portlet search sessions');
            },
            hide: function () {
                $('#AdminInterfaceSessionSearch').hide();
            },
            show: function () {
                $('#AdminInterfaceSessionSearch').show();
            },
        }

        // register the portlet
        ITSInstance.portletSessionSearch = Object.create(ITSPortletSessionSearch);
        ITSInstance.UIController.registerPortlet(ITSInstance.portletSessionSearch);

        //show the portlet
        ITSInstance.MessageBus.subscribe("CurrentUser.Loaded", function () {
            if (ITSInstance.users.currentUser.HasTestingOfficeAccess) {
                setTimeout(function() { $('#AdminInterfaceSessionSearch').show(); }, 1000);
            } else {
                setTimeout(function() { $('#AdminInterfaceSessionSearch').hide(); }, 1000);
            }
        }, true);

        $('#AdminInterfaceSessionSearchInputUsername').keypress(function (e) {
            if (e.which == '13') {
                $('#AdminInterfaceSessionSearchButton').click();
            }
        });

    })

})() // iife