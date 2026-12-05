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
//# sourceURL=TestCatalogPortlet/init.js

(function() { // iife to prevent pollution of the global memspace

    $.get(ITSJavaScriptVersion + '/Plugins/TestCatalogPortlet/portlet.html', function (htmlLoaded) {
        // disable the portlet while the tests are not available
        //$("#AdminInterfaceInviteTCatalog").prop('disabled', true);
        //$("#AdminInterfaceInviteTCatalog").children().prop('disabled', true);
        //$("#AdminInterfaceInviteTCatalog").fadeTo("quick", 0.3);

        var ITSPortletTestCatalog = {
            info: new ITSPortletAndEditorRegistrationInformation('020247ef-5afd-4ab4-9f99-0aa1f4466978', 'Test catalog portlet', '1.0', 'Copyright (C) 2018-2026 Quopt IT Services B.V.', 'Shows a portlet that will allow easy linking into the test catalog information.'),
            defaultShowOrder : 123,
            html: htmlLoaded,
            addToInterface : function () {
                AdminInterfaceInviteTCatalogDiv = $('<div class="col-md-4" id="AdminInterfaceInviteTCatalog">');
                $('#AdminInterfacePortlets').append(AdminInterfaceInviteTCatalogDiv);
                $('#AdminInterfaceInviteTCatalog').append(this.html);
                $("#AdminInterfaceInviteTCatalog").css("display", "none");
            },
            testList: [],
            afterOfficeLogin: function () {
                ITSLogger.logMessage(logLevel.INFO,'Init portlet test catalog');
                ITSInstance.tests.loadAvailableTests(
                    function () {
                        // load the tests in the dropdown
                        $('#AdminInterfaceInviteTCatalogdropdownMenuItems').empty();
                        //<button class="dropdown-item" type="button">Test 1</button>
                        for (i = 0; i < ITSInstance.tests.testList.length; i++) {
                            if (ITSInstance.tests.testList[i].TestType==0) {
                                $('#AdminInterfaceInviteTCatalogdropdownMenuItems').append('<button class="dropdown-item" type="button" onclick="ITSRedirectPath(\'Catalog&TestType=0&TestID=' + ITSInstance.tests.testList[i].ID + '\');">' +
                                    ITSInstance.tests.testList[i].Description + '</button>');
                            }
                        }
                    },
                    function () {
                    }
                );
            },
            hide: function () {
                $('#AdminInterfaceInviteTCatalog').hide();
            },
            show: function () {
                $('#AdminInterfaceInviteTCatalog').show();
            },
        }

        // register the portlet
        ITSInstance.portletTestCatalog = Object.create(ITSPortletTestCatalog);
        ITSInstance.UIController.registerPortlet(ITSInstance.portletTestCatalog);

        //show the portlet
        ITSInstance.MessageBus.subscribe("CurrentUser.Loaded", function () {
            if (ITSInstance.users.currentUser.HasTestingOfficeAccess) {
                setTimeout(function() { $('#AdminInterfaceInviteTCatalog').show(); }, 1000);
            } else {
                setTimeout(function() { $('#AdminInterfaceInviteTCatalog').hide(); }, 1000);
            }
        }, true);
    })

})() // iife