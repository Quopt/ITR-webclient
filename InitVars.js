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
// Initialize the default variables and load all the javascript files required for the ITS application
// all scripts are loaded deferred so the user can login while the scripts are loading

// and now init the application
document.write("<script type='text/javascript' src='" + ITSJavaScriptVersion + "/ITSBootstrap.js'><\/script>");

if (window.location.href.indexOf('DevMode=Y') >= 0 ) {
    var DebugMode=true;
    // %DEVMODESTART%

    // %DEVMODEEND%
}

if (window.location.href.indexOf('TestMode=Y') >= 0 ) {
    // TODO : add stubbing to the generic ajax calls
    // %TESTMODESTART%

    // %TESTMODEEND%
}

// load all the required components for the test taking environment ONLY
// %TESTRUNSTART%

// %TESTRUNEND%

var loadOfficeComponentsAlreadyCalled = false;
var loadPortletsCount, loadEditorsCount;

function onDemandScript ( url, callback ) {
    callback = (typeof callback != 'undefined') ? callback : {};

    $.ajax({
        type: "GET",
        url: url,
        headers: { 'BrowserID': ITSInstance.BrowserID},
        success: callback,
        dataType: "script",
        timeout: 30000,
        cache: true
    });
}

function loadOfficeComponents() {
    if (! loadOfficeComponentsAlreadyCalled) {
        loadOfficeComponentsAlreadyCalled = true;

        loadPortletsCount = 0;
        // %OFFICEPORTLETSTART%
        onDemandScript(ITSJavaScriptVersion + "/Plugins/SessionNewPortlet/init.js");  loadPortletsCount ++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/SessionProgressPortlet/init.js"); loadPortletsCount ++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/SessionOverviewPortlet/init.js"); loadPortletsCount ++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/TestCatalogPortlet/init.js"); loadPortletsCount ++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/CourseCatalogPortlet/init.js"); loadPortletsCount ++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/CreditsUsedPortlet/init.js"); loadPortletsCount ++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/UserPreferencesPortlet/init.js"); loadPortletsCount ++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/UsersLoggedInPortlet/init.js"); loadPortletsCount ++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/CourseTeachingSessionPortlet/init.js"); loadPortletsCount ++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/CourseClassroomSessionPortlet/init.js"); loadPortletsCount ++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/CourseIndividualSessionPortlet/init.js"); loadPortletsCount ++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/SessionPnPPortlet/init.js"); loadPortletsCount ++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/SessionSearchPortlet/init.js"); loadPortletsCount ++;
        // %OFFICEPORTLETEND%

        // load all the editors and viewers
        loadEditorsCount = 0;
        // %OFFICEEDITORSTART%
        onDemandScript(ITSJavaScriptVersion + "/Plugins/SessionNewEditor/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/SessionEditor/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/TestCatalogViewer/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/ScreenTemplateEditor/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/TestTemplateEditor/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/SessionMailer/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/SessionViewAnswers/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/SessionViewReports/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/ReportTemplateEditor/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/SessionLister/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/PersonLister/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/PersonEditor/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/ResetPassword/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/ConsultantLister/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/ConsultantEditor/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/OrganisationLister/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/OrganisationEditor/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/GrantCredits/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/ScreenTemplateLocalPublisher/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/TestTemplateLocalPublisher/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/ReportTemplateLocalPublisher/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/CreditsUsedLister/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/CreditsOrderByMail/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/ServerSettings/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/ServerSettingsPublics/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/CustomerSettings/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/MailTemplateEditor/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/SessionChangeEditor/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/BatteryLister/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/BatteryEditor/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/GroupSessionEditor/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/GroupSessionLister/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/DownloadData/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/TranslationEditor/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/TokenLister/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/CreditsUsedListerServer/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/CreditsGrantedLister/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/ServerLogs/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/SessionAuditTrail/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/ServerData/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/PublicSessionEditor/init.js"); loadEditorsCount++;
        onDemandScript(ITSJavaScriptVersion + "/Plugins/CourseTeachingSession/init.js"); loadEditorsCount++;
        // %OFFICEEDITOREND%
    }
};