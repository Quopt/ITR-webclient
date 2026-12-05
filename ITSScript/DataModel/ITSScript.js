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

function ITSScript (parent, session) {
    this.myParent = parent;
    this.ITSSession = session;
}

ITSScript.prototype.newScriptLine = function() {
    var newScriptLine = new ITSScriptLine(this.myParent, this.ITSSession);
    this.scriptLines.push(newScriptLine);
    return newScriptLine;
}

function ITSScriptLine (parent, session) {
    this.myParent = parent;
    this.ITSSession = session;
    this.lineType = "unknown"; // "unknown", "ifthenelse", "callfunction", "assignment", "caseline", "case", "repeatloop", "functiondeclaration", "statements", "variables"

    this.scriptLines = []; //only used for script blocks. Depending on the line type different fields are present.
}

