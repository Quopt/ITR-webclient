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
//# sourceURL=TestCatalogViewer/init.js

(function() { // iife to prevent pollution of the global memspace

// add the portlet at the proper place, add portlet.html to AdminInterfacePortlets
    AdminInterfaceTestCatalogViewDiv = $('<div class="container-fluid" id="AdminInterfaceTestCatalogView" style="display: none;">');
    $('#ITSMainDiv').append(AdminInterfaceTestCatalogViewDiv);
    $(AdminInterfaceTestCatalogViewDiv).load(ITSJavaScriptVersion + '/Plugins/TestCatalogViewer/viewer.html', function () {
        ITSInstance.translator.translateDiv("#AdminInterfaceTestCatalogView");
    });

    var ITSTestCatalogViewer = function () {
        this.info = new ITSPortletAndEditorRegistrationInformation('a83bbacb-14ba-4e4a-ba9b-c86ce785ae69', 'Test catalog viewer', '1.0', 'Copyright (C) 2018-2026 Quopt IT Services B.V.', 'View the information of a test in the test catalog.');
        this.path = "Catalog";
    };

    ITSTestCatalogViewer.prototype.init = function () {
    };

    ITSTestCatalogViewer.prototype.hide = function () {
        $('#AdminInterfaceTestCatalogView').hide();
    };

    ITSTestCatalogViewer.prototype.show = function () {
        $('#NavbarsAdmin').show();
        $('#NavbarsAdmin').visibility = 'visible';
        $('#NavBarsFooter').show();
        $('#AdminInterfaceTestCatalogView').show();
        ITSInstance.UIController.initNavBar();

        this.generateTestDropdown();

        this.currentTest = {};

        if (getUrlParameterValue('TestID')) {
            this.TestID = getUrlParameterValue('TestID');

            if (ITSInstance.tests.testListLoaded) {
                this.showTest(this.TestID);
            } else {
                ITSInstance.UIController.showInterfaceAsWaitingOn();
                ITSInstance.tests.loadAvailableTests(function () {
                    this.generateTestDropdown();
                    this.showTest(this.TestID);
                }.bind(this),
                  function () {
                      ITSInstance.UIController.showInterfaceAsWaitingOff();
                      ITSInstance.UIController.showError("ITSOrganisationLister.LoadListFailed", "The Organisation list could not be loaded at this moment.", '',
                          'window.history.back();');
                  } );
            }
        }
    };

    ITSTestCatalogViewer.prototype.generateTestDropdown = function () {
        // load the tests in the dropdown
        $('#AdminInterfaceViewTestCatalogDropdownMenu').empty();
        //<button class="dropdown-item" type="button">Test 1</button>
        for (i = 0; i < ITSInstance.tests.testList.length; i++) {
            if (ITSInstance.tests.testList[i].TestType == getUrlParameterValue("TestType")) {
                $('#AdminInterfaceViewTestCatalogDropdownMenu').append('<button class="dropdown-item" type="button" onclick="ITSInstance.viewCatalogController.showTest(\'' + ITSInstance.tests.testList[i].ID + '\');">' +
                    ITSInstance.tests.testList[i].getTestFormatted() + '</button>');
            }
        }
    };

    ITSTestCatalogViewer.prototype.showTest = function (testID) {
        // check if this test is present
        ITSInstance.UIController.showInterfaceAsWaitingOff();
        var testIndex = ITSInstance.tests.findTestById(ITSInstance.tests.testList,testID);
        if (testIndex >= 0) {
            this.currentTest = ITSInstance.tests.testList[testIndex];
            DataBinderTo('AdminInterfaceTestCatalogView', this.currentTest);
            if (!this.currentTest.detailsLoaded) {
                ITSInstance.UIController.showInterfaceAsWaitingOn();
                this.currentTest.loadTestDetailDefinition(this.showTest.bind(this,testID), function () { ITSInstance.UIController.showInterfaceAsWaitingOff(); });
            }
        }
    };

    // register the portlet
    ITSInstance.viewCatalogController = new ITSTestCatalogViewer();
    ITSInstance.UIController.registerEditor(ITSInstance.viewCatalogController);

    // register the menu items

})() //iife