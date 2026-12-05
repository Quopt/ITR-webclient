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

function ITSCreditUsagePerMonth  (uParent) {
    this.myParent = uParent;
    this.year = 0;
    this.month = 0;
    this.ticks = 0;
    this.DiscountedTicks = 0;
};


function ITSCreditGrant (uParent) {
    this.myParent = uParent;
    this.ID = newGuid();
    this.UserID = "";
    this.CompanyID = "";
    this.GrantedWhen = new Date();
    this.Remarks = "";
    this.CreditsGranted = 0;
    this.Paid = true;
    this.UserDescription = "";

    this.persistentProperties = [
        'ID','UserID','CompanyID','GrantedWhen',
        'Remarks','CreditsGranted', 'Paid', 'UserDescription'
    ];

    this.lastSavedJSON = "";
};

ITSCreditGrant.prototype.saveToServer = function (OnSuccess, OnError) {
    this.lastSavedJSON = ITSJSONStringify(this);
    ITSInstance.genericAjaxUpdate('creditgrants/' + this.ID, this.lastSavedJSON, OnSuccess, OnError, "N", "Y");
    ITSInstance.MessageBus.publishMessage("CreditGrant.Create", this);
};

function ITSCreditGrants(uParent) {
    this.myParent = uParent;

    this.currentlyLoading = false;
    this.creditGrantsList = [];
};

ITSCreditGrants.prototype.loadCreditGrants = function (companyId, OnSuccess, OnError) {
    this.loadOK = OnSuccess;
    this.loadError = OnError;
    this.listLoaded = false;
    if (!this.currentlyLoading) {
        this.currentlyLoading = true;
        this.listLoaded = false;
        this.creditGrantsList = [];
        ITSInstance.JSONAjaxLoader('creditgrants', this.creditGrantsList,
            this.loadOKcallback.bind(this), this.loadErrorcallback.bind(this), 'ITSCreditGrant', 0, 100, "GrantedWhen desc", "N", "N", "N", "CompanyID='" + companyId + "'");
    }
};
ITSCreditGrants.prototype.loadOKcallback = function () {
    this.listLoaded = true;
    this.currentlyLoading = false;
    this.loadOK();
};
ITSCreditGrants.prototype.loadErrorcallback = function () {
    this.currentlyLoading = false;
    this.loadError();
};
