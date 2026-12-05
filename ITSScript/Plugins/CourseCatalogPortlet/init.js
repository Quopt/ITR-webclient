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
//# sourceURL=CourseCatalogPortlet/init.js

(function() { // iife to prevent pollution of the global memspace

    $.get(ITSJavaScriptVersion + '/Plugins/CourseCatalogPortlet/portlet.html', function (htmlLoaded) {
        // disable the portlet while the tests are not available
        //$("#AdminInterfaceInviteCCatalog").prop('disabled', true);
        //$("#AdminInterfaceInviteCCatalog").children().prop('disabled', true);
        //$("#AdminInterfaceInviteCCatalog").fadeTo("quick", 0.3);

        var ITSPortletCourseCatalog = {
            info: new ITSPortletAndEditorRegistrationInformation('392d01b4-b224-4e07-b9cd-c1dab2512999', 'Course catalog portlet', '1.0', 'Copyright (C) 2018-2026 Quopt IT Services B.V.', 'Shows a portlet that will allow easy linking into the course catalog information.'),
            defaultShowOrder : 122,
            html: htmlLoaded,
            addToInterface : function () {
                AdminInterfaceInviteCCatalogDiv = $('<div class="col-md-4" id="AdminInterfaceInviteCCatalog">');
                $('#AdminInterfacePortlets').append(AdminInterfaceInviteCCatalogDiv);
                $('#AdminInterfaceInviteCCatalog').append(this.html);
                $('#AdminInterfaceInviteCCatalog').css("display", "none");
            },
            testList: [],
            afterOfficeLogin: function () {
                ITSLogger.logMessage(logLevel.INFO,'Init portlet course catalog');
                ITSInstance.tests.loadAvailableTests(
                    function () {
                        // load the tests in the dropdown
                        $('#AdminInterfaceInviteCCatalogdropdownMenuItems').empty();
                        //<button class="dropdown-item" type="button">Test 1</button>
                        for (i = 0; i < ITSInstance.tests.testList.length; i++) {
                            if (ITSInstance.tests.testList[i].TestType==1000) {
                                $('#AdminInterfaceInviteCCatalogdropdownMenuItems').append('<button class="dropdown-item" type="button" onclick="ITSRedirectPath(\'Catalog&TestType=1000&TestID=' + ITSInstance.tests.testList[i].ID + '\');">' +
                                    ITSInstance.tests.testList[i].Description + '</button>');
                            }
                        }
                    },
                    function () {
                    }
                );
            },
            hide: function () {
                $('#AdminInterfaceInviteCCatalog').hide();
            },
            show: function () {
                $('#AdminInterfaceInviteCCatalog').show();
            },
        }

        // register the portlet
        ITSInstance.portletCourseCatalog = Object.create(ITSPortletCourseCatalog);
        ITSInstance.UIController.registerPortlet(ITSInstance.portletCourseCatalog);

        //show the portlet
        ITSInstance.MessageBus.subscribe("CurrentUser.Loaded", function () {
            if (ITSInstance.users.currentUser.HasEducationalOfficeAccess) {
                setTimeout(function() { $('#AdminInterfaceInviteCCatalog').show(); }, 1000);
            } else {
                setTimeout(function() { $('#AdminInterfaceInviteCCatalog').hide(); }, 1000);
            }
        }, true);
    })

})() // iife