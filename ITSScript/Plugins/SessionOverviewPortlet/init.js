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
//# sourceURL=SessionOverviewPortlet/init.js

(function() { // iife to prevent pollution of the global memspace

// add the portlet at the proper place, add portlet.html to AdminInterfacePortlets
    $.get(ITSJavaScriptVersion + '/Plugins/SessionOverviewPortlet/portlet.html', function (htmlLoaded) {
        var ITSPortletReadySessions = {
            info: new ITSPortletAndEditorRegistrationInformation('93e0bdc4-3f20-42c8-887e-8aa8ceee2baa', 'Session overview portlet', '1.0', 'Copyright (C) 2018-2026 Quopt IT Services B.V.', 'Presents an overview of sessions that have recently finished and an option to view them'),
            defaultShowOrder : 3,
            html : htmlLoaded,
            addToInterface : function () {
                AdminInterfaceInviteRRSessionsDiv = $('<div class="col-md-4" id="AdminInterfaceInviteRRSessions">');
                $('#AdminInterfacePortlets').append(AdminInterfaceInviteRRSessionsDiv);
                $('#AdminInterfaceInviteRRSessions').append(this.html);
                $('#AdminInterfaceInviteRRSessions').hide();
            },
            afterOfficeLogin: function () {
                ITSLogger.logMessage(logLevel.INFO,'Init portlet ready sessions');
                ITSInstance.portletReadySessions.reloadAfterDelay();
            },
            loadSuccess: function () {
                ITSLogger.logMessage(logLevel.INFO,'Portlet sessions loaded');
                $('#AdminInterfaceInviteRRSessionsTable tr').remove();
                for (i = 0; (i < 3) && (i < ITSInstance.portletReadySessions.sessionsToShow.length); i++) {
                    $('#AdminInterfaceInviteRRSessionsTable').append('<tr><td onclick=ITSRedirectPath("Session&SessionID=' + ITSInstance.portletReadySessions.sessionsToShow[i].id + '");>' + ITSInstance.portletReadySessions.sessionsToShow[i].Description  + " / " + ITSInstance.portletReadySessions.sessionsToShow[i].EMail + '</td></tr>');
                }
                ITSInstance.portletReadySessions.waitingForReloadAfterDelay = false;
            },
            loadError: function () {
                ITSLogger.logMessage(logLevel.INFO,'Sessions generated an error');
                ITSInstance.portletReadySessions.waitingForReloadAfterDelay = false;
            },
            newPortletReadySession: function () {
                newObj = Object.create(ITSCandidateSession);
                ITSInstance.portletReadySessions.sessionsToShow[ITSInstance.portletReadySessions.sessionsToShow.length] = newObj;
                return newObj;
            },
            reload: function () {
                //setTimeout(ITSInstance.portletReadySessions.reload, 60000);
                ITSInstance.portletReadySessions.sessionsToShow.length = 0;
                setTimeout( function () {
                    ITSInstance.genericAjaxLoader(
                        'sessionsview',
                        ITSInstance.portletReadySessions.sessionsToShow,
                        ITSInstance.portletReadySessions.loadSuccess,
                        ITSInstance.portletReadySessions.loadError,
                        ITSInstance.portletReadySessions.newPortletReadySession,
                        0,
                        3,
                        'EndedAt desc', "N", "N", "Y", "Status=30,Status=31,SessionType=0", "",true
                    );
                }.bind(this), 1);
            },
            reloadAfterDelay: function () {
                if (! ITSInstance.portletReadySessions.waitingForReloadAfterDelay) {
                    ITSInstance.portletReadySessions.waitingForReloadAfterDelay = true;
                    setTimeout(ITSInstance.portletReadySessions.reload, 10);
                }
            },
            sessionsToShow: [],
            hide: function () {
                $('#AdminInterfaceInviteRRSessions').hide();
            },
            show: function () {
                $('#AdminInterfaceInviteRRSessions').show();
            },
        }

        // register the portlet
        ITSInstance.portletReadySessions = Object.create(ITSPortletReadySessions);
        ITSInstance.UIController.registerPortlet(ITSInstance.portletReadySessions);
        ITSInstance.portletReadySessions.waitingForReloadAfterDelay = false;

        ITSInstance.MessageBus.subscribe("Session.Delete", ITSInstance.portletReadySessions.reloadAfterDelay);
        ITSInstance.MessageBus.subscribe("CurrentCompany.Refreshed", ITSInstance.portletReadySessions.reloadAfterDelay);

        // show the portlet
        ITSInstance.MessageBus.subscribe("CurrentUser.Loaded", function () {
            if (ITSInstance.users.currentUser.HasTestingOfficeAccess) {
                setTimeout(function() { $('#AdminInterfaceInviteRRSessions').show(); }, 1000);
            } else {
                setTimeout(function() { $('#AdminInterfaceInviteRRSessions').hide(); }, 1000);
            }
        }, true);

    })

})() //iife