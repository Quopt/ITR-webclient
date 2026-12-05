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
ITSMessageBus = function () {
    this.subscriptions = {} ;
    this.eventsFired = {};
};

ITSMessageBus.prototype.subscribe = function (MessageType, functionToCall, checkIfAlreadyFired) {
    if (!this.subscriptions[MessageType]) {
        this.subscriptions[MessageType] = [];
    }
    this.subscriptions[MessageType].push(functionToCall);
    if (checkIfAlreadyFired) {
        // check if the event is already fired and if so call the function
        if (this.eventsFired[MessageType]) functionToCall();
    }
};

ITSMessageBus.prototype.unsubscribe = function (MessageType, functionToCall) {
    if (this.subscriptions[MessageType]) {
        var L = this.subscriptions[MessageType].length;
        while (i < L) {
            if(this.subscriptions[MessageType][i] === functionToCall) break;
            ++i;
        }
        if (i < L) {
            this.subscriptions[MessageType].splice(i);
        }
    }
};

ITSMessageBus.prototype.publishMessage = function (MessageType, MessageParameters) {
    //ITSLogger.logMessage(logLevel.ERROR,"publishMessage " + MessageType + "(" + MessageParameters + ")");
    this.eventsFired[MessageType] = true;
    if (this.subscriptions[MessageType]) {
        for (var i=0; i < this.subscriptions[MessageType].length; i++ ) {
            setTimeout(this.subscriptions[MessageType][i].bind(this.subscriptions[MessageType][i], MessageParameters) , 1);
        }
    };
};