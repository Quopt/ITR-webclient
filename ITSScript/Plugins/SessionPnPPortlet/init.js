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
//# sourceURL=SessionPnPPortlet/init.js

(function() { // iife to prevent pollution of the global memspace

    $.get(ITSJavaScriptVersion + '/Plugins/SessionPnPPortlet/portlet.html', function (htmlLoaded) {
        var ITSportletPnPSession = {
            info: new ITSPortletAndEditorRegistrationInformation('33404c03-58e6-447d-bef7-f073acbd6fee', 'PnP session portlet', '1.0', 'Copyright (C) 2018-2026 Quopt IT Services B.V.', 'Copy answers from paper into the system using a special test booklet.'),
            defaultShowOrder : 190,
            html: htmlLoaded,
            addToInterface : function () {
                AdminInterfacePnPSessionPortletDiv = $('<div class="col-md-4" id="AdminInterfaceInvitePnPSession">');
                $('#AdminInterfacePortlets').append(AdminInterfacePnPSessionPortletDiv);
                $('#AdminInterfaceInvitePnPSession').append(this.html);
                $('#AdminInterfaceInvitePnPSession').hide();

            },
            afterOfficeLogin: function () {
                ITSLogger.logMessage(logLevel.INFO,'Init portlet pnp session');
                ITSInstance.batteries.loadAvailableBatteries(function () {}, function () {});
                ITSInstance.tests.loadAvailableTests(function () { ITSInstance.portletPnPSession.testListLoaded(); },function () {});
            },
            testListLoaded: function () {
                $('#AdminInterfaceInvitePnPSessionTestName').empty();
                for (i = 0; i < ITSInstance.tests.testList.length; i++) {
                    if (ITSInstance.tests.testList[i].TestType==0) {
                        $('#AdminInterfaceInvitePnPSessionTestName').append('<option notranslate class="form-control form-control-sm" value="'+ITSInstance.tests.testList[i].ID+'">'+ITSInstance.tests.testList[i].Description+'</option>');
                    }
                }
            },
            startNewSession: function () {
                // check inputs, session name is mandatory
                var testID = $('#AdminInterfaceInvitePnPSessionTestName').val();
                var sessionDescription = $('#AdminInterfaceInvitePnPSessionInputSessionName').val().trim();
                var tempTest = ITSInstance.tests.testList[ ITSInstance.tests.findTestById(ITSInstance.tests.testList, testID) ];
                if ((testID != "") && (sessionDescription != "")) {
                    // create a new session and add a test
                    var newSession = ITSInstance.candidateSessions.newCandidateSession();
                    ITSInstance.portletPnPSession.newSession = newSession;
                    newSession.Description = sessionDescription;
                    newSession.PersonID = '00000000-0000-0000-0000-000000000000';
                    newSession.Person.ID = newSession.PersonID;
                    newSession.Person.Active = false;
                    newSession.Person.EMail = ITSInstance.translator.getTranslatedString( 'ITS', 'NullSystemUSer', 'Inactive system user')
                    newSession.Person.PersonType = 1;
                    newSession.SessionType = 3;
                    newSession.Status = 30;
                    newSession.newCandidateSessionTest( tempTest );
                    newSession.SessionTests[0].Status = 30;
                    newSession.EndedAt = new Date.now();
                    newSession.saveToServerIncludingTestsAndPerson( ITSInstance.portletPnPSession.startNewSessionOK,
                         function () { ITSInstance.UIController.showInfo('portletPnPSession.InputMissing', 'Please enter a description and select a test for the PnP session.', "", "") } );
                } else {
                    ITSInstance.UIController.showInfo('portletPnPSession.InputMissing', 'Please enter a description and select a test for the PnP session.', "", "");
                }
            },
            startNewSessionOK: function () {
                var SessionID = ITSInstance.portletPnPSession.newSession.ID;
                var FirstLink = 'Session&SessionType=3&SessionID='+ SessionID;
                var SecondLink = 'SessionViewAnswers&SessionType=3&checkAnswers=1&SessionID='+ SessionID + '&SessionTestID=' + ITSInstance.portletPnPSession.newSession.SessionTests[0].ID;
                history.pushState(FirstLink, FirstLink, Global_OriginalURL + '?Path=' + FirstLink);
                ITSRedirectPath(SecondLink);
            },
            hide: function () {
                $('#AdminInterfaceInvitePnPSession').hide();
            },
            show: function () {
                $('#AdminInterfaceInvitePnPSession').show();
            },
        }

        // register the portlet
        ITSInstance.portletPnPSession = Object.create(ITSportletPnPSession);
        ITSInstance.UIController.registerPortlet(ITSInstance.portletPnPSession);

        //show the portlet
        ITSInstance.MessageBus.subscribe("CurrentUser.Loaded", function () {
            if (ITSInstance.users.currentUser.HasTestingOfficeAccess) {
                setTimeout(function() { $('#AdminInterfaceInvitePnPSession').show(); }, 1000);
            } else {
                setTimeout(function() { $('#AdminInterfaceInvitePnPSession').hide(); }, 1000);
            }
        }, true);

        $('#AdminInterfaceInvitePnPSessionInputUsername').keypress(function (e) {
            if (e.which == '13') {
                $('#AdminInterfaceInvitePnPSessionButton').click();
            }
        });

    })

})() // iife