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

// the bootstrap loads all DataModel and Support files
// support files
document.write("<script type='text/javascript' src='" + ITSJavaScriptVersion + "/Support/ITSTranslate.js'><\/script>");
document.write("<script type='text/javascript' src='" + ITSJavaScriptVersion + "/Support/ITSHelpers.js'><\/script>");
document.write("<script type='text/javascript' src='" + ITSJavaScriptVersion + "/Support/ITS_UI.js'><\/script>");
document.write("<script type='text/javascript' src='" + ITSJavaScriptVersion + "/Support/ITSControllers.js'><\/script>");
document.write("<script type='text/javascript' src='" + ITSJavaScriptVersion + "/Support/ITSMessageBus.js'><\/script>");
document.write("<script type='text/javascript' src='" + ITSJavaScriptVersion + "/Support/ITSActions.js'><\/script>");

// datamodel files
document.write("<script type='text/javascript' src='" + ITSJavaScriptVersion + "/DataModel/ITSCompanies.js'><\/script>");
document.write("<script type='text/javascript' src='" + ITSJavaScriptVersion + "/DataModel/ITSTest.js'><\/script>");
document.write("<script type='text/javascript' src='" + ITSJavaScriptVersion + "/DataModel/ITSBattery.js'><\/script>");
document.write("<script type='text/javascript' src='" + ITSJavaScriptVersion + "/DataModel/ITSUsers.js'><\/script>");
document.write("<script type='text/javascript' src='" + ITSJavaScriptVersion + "/DataModel/ITSCreditUsages.js'><\/script>");
document.write("<script type='text/javascript' src='" + ITSJavaScriptVersion + "/DataModel/ITSCandidate.js'><\/script>");
document.write("<script type='text/javascript' src='" + ITSJavaScriptVersion + "/DataModel/ITSCandidateSession.js'><\/script>");
document.write("<script type='text/javascript' src='" + ITSJavaScriptVersion + "/DataModel/ITSScript.js'><\/script>");
document.write("<script type='text/javascript' src='" + ITSJavaScriptVersion + "/DataModel/ITSScreenTemplates.js'><\/script>");
document.write("<script type='text/javascript' src='" + ITSJavaScriptVersion + "/DataModel/ITSGraph.js'><\/script>");
document.write("<script type='text/javascript' src='" + ITSJavaScriptVersion + "/DataModel/ITSReport.js'><\/script>");

// only javascript file that is loaded deferred to start the initialisation process, otherwise all else will fail
document.write("<script type='text/javascript' src='" + ITSJavaScriptVersion + "/ITSInit.js' defer><\/script>");
