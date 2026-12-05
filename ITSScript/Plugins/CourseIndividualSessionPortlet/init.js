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
//# sourceURL=CourseIndividualSessionPortlet/init.js

(function() { // iife to prevent pollution of the global memspace

// add the portlet at the proper place, add portlet.html to AdminInterfacePortlets
    $.get(ITSJavaScriptVersion + '/Plugins/CourseIndividualSessionPortlet/portlet.html', function (htmlLoaded) {
        var ITSportletTeachingIndividualSessions = {
            info: new ITSPortletAndEditorRegistrationInformation('fb29d2ae-f735-4361-a01b-6fef87f20fa1', 'Teaching individual sessions portlet', '1.0', 'Copyright (C) 2018-2026 Quopt IT Services B.V.', 'Presents an overview of individual teaching sessions, an option to view the list and an option to create a new one.'),
            defaultShowOrder : 102,
            html : htmlLoaded,
            addToInterface : function () {
                var AdminInterfaceTeachingIndividualPortletDiv = $('<div class="col-md-4" id="AdminInterfaceTeachingIndividualPortlet">');
                $('#AdminInterfacePortlets').append(AdminInterfaceTeachingIndividualPortletDiv);
                $('#AdminInterfaceTeachingIndividualPortlet').append(this.html);
                $('#AdminInterfaceTeachingIndividualPortlet').hide();
            },
            afterOfficeLogin: function () {
                ITSLogger.logMessage(logLevel.INFO,'Init portlet teaching sessions');
                ITSInstance.portletTeachingIndividualSessions.reloadAfterDelay();
            },
            loadSuccess: function () {
                ITSLogger.logMessage(logLevel.INFO,'Portlet teaching loaded');
                $('#AdminInterfaceTeachingIndividualPortletTable tr').remove();
                for (i = 0; (i < 3) && (i < ITSInstance.portletTeachingIndividualSessions.sessionsToShow.length); i++) {
                    $('#AdminInterfaceTeachingIndividualPortletTable').append('<tr><td onclick=ITSRedirectPath("Session&SessionType=1003&SessionID=' + ITSInstance.portletTeachingIndividualSessions.sessionsToShow[i].id + '");>' + ITSInstance.portletTeachingIndividualSessions.sessionsToShow[i].Description + '</td></tr>');
                }
                ITSInstance.portletTeachingIndividualSessions.waitingForReloadAfterDelay = false;
            },
            loadError: function () {
                ITSLogger.logMessage(logLevel.INFO,'teaching generated an error');
                ITSInstance.portletTeachingIndividualSessions.waitingForReloadAfterDelay = false;
            },
            newPortletReadySession: function () {
                newObj = Object.create(ITSCandidateSession);
                ITSInstance.portletTeachingIndividualSessions.sessionsToShow[ITSInstance.portletTeachingIndividualSessions.sessionsToShow.length] = newObj;
                return newObj;
            },
            reload: function () {
                //setTimeout(ITSInstance.portletTeachingIndividualSessions.reload, 60000);
                ITSInstance.portletTeachingIndividualSessions.sessionsToShow.length = 0;
                setTimeout( function () {
                    ITSInstance.genericAjaxLoader(
                        'sessionsview',
                        ITSInstance.portletTeachingIndividualSessions.sessionsToShow,
                        ITSInstance.portletTeachingIndividualSessions.loadSuccess,
                        ITSInstance.portletTeachingIndividualSessions.loadError,
                        ITSInstance.portletTeachingIndividualSessions.newPortletReadySession,
                        0,
                        3,
                        'EndedAt desc', "N", "N", "Y", "SessionType=1003", "", true
                    );
                }.bind(this), 1);
            },
            reloadAfterDelay: function () {
                if (! ITSInstance.portletTeachingIndividualSessions.waitingForReloadAfterDelay) {
                    ITSInstance.portletTeachingIndividualSessions.waitingForReloadAfterDelay = true;
                    setTimeout(ITSInstance.portletTeachingIndividualSessions.reload, 10);
                }
            },
            sessionsToShow: [],
            hide: function () {
                $('#AdminInterfaceTeachingIndividualPortlet').hide();
            },
            show: function () {
                $('#AdminInterfaceTeachingIndividualPortlet').show();
            },
            newSession: function() {
                ITSInstance.newCandidateSessionController.createNewSession('');
                ITSRedirectPath('NewSession&SessionType=1003');
            }
        }

        // register the portlet
        ITSInstance.portletTeachingIndividualSessions = Object.create(ITSportletTeachingIndividualSessions);
        ITSInstance.UIController.registerPortlet(ITSInstance.portletTeachingIndividualSessions);
        ITSInstance.portletTeachingIndividualSessions.waitingForReloadAfterDelay = false;

        ITSInstance.MessageBus.subscribe("Session.Delete", ITSInstance.portletTeachingIndividualSessions.reloadAfterDelay);
        ITSInstance.MessageBus.subscribe("Session.Update", ITSInstance.portletTeachingIndividualSessions.reloadAfterDelay);
        ITSInstance.MessageBus.subscribe("CurrentCompany.Refreshed", ITSInstance.portletTeachingIndividualSessions.reloadAfterDelay);

        // show the portlet
        ITSInstance.MessageBus.subscribe("CurrentUser.Loaded", function () {
            if (ITSInstance.users.currentUser.HasEducationalOfficeAccess) {
                setTimeout(function() { $('#AdminInterfaceTeachingIndividualPortlet').show(); }, 1000);
            } else {
                setTimeout(function() { $('#AdminInterfaceTeachingIndividualPortlet').hide(); }, 1000);
            }
        }, true);

    })

})() //iife