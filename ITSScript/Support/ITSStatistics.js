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

// function to norm test results with given data
// example to call this function
// normValue (3 , [ [-99,0], [0,5], [5,9], [9,16], [16,21], [21,99] ],  [ "0"  , "1"  , "2"  , "3"  , "4"  , "5"  ] )
//  the result will be "1" since the raw score value of 3 is in the second range of values [0,5] and the corresponding norm value is 1
//  for a raw score of 5 the resulting value would be "2" since it is in the 5,9 range. The values given are interpreted as >= 5 and < 9.
function normValue ( rawscore, rawscore2Darray, normvaluearray) {
    if (typeof(rawscore) == "string") { rawscore = Number(rawscore); }

    var resultFound = false;
    var i =0;
    for (i =0; i < rawscore2Darray.length; i ++) {
        if ( (rawscore >= rawscore2Darray[i][0]) && (rawscore < rawscore2Darray[i][1])) {
            resultFound = true;
            break;
        }
    }

    if (resultFound) {
        return normvaluearray[i];
    } else {
        return undefined;
    }
};