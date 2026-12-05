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

var ITSJavaScriptVersion="ITSScript"; // the required sub folder where the javascript and plugins are loaded from
// this is the base path to the application on the server. Many paths are linked to this path in javascript for security reasons (same site policy)
var configBaseURL = "https://" + document.location.host;
if (document.location.host.indexOf("localhost") == 0) {
    if (document.location.protocol == "http:") {
        configBaseURL = "http://localhost";
    } else if (document.location.port != 80) {
        configBaseURL = "http://localhost:443";
    }
    if (document.location.port > 10000) { configBaseURL = "http://localhost:443"; }// dev environment
}
var CopyrightString = ""; // this copyright line is shown by default. You will need to claim copyright of the pages server for your customers protection (copyright laws ... sigh)
var CompanyName = ""; // this is the default company name
var DebugMode=false;