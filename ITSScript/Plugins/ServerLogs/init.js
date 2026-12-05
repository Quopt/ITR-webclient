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
//# sourceURL=ServerLogs/init.js

(function() { // iife to prevent pollution of the global memspace

// add the portlet at the proper place, add portlet.html to AdminInterfacePortlets
    var EditorDiv = $('<div class="container-fluid" id="ServerLogsInterfaceSessionEdit" style="display: none;">');
    $('#ITSMainDiv').append(EditorDiv);

    $(EditorDiv).load(ITSJavaScriptVersion + '/Plugins/ServerLogs/editor.html', function () {
       // things to do after loading the html
    });

    var ITSServerLogsEditor = function () {
        this.info = new ITSPortletAndEditorRegistrationInformation('6355e38c-3d38-4286-8c93-c076e7be859f', 'ServerLogs editor', '1.0', 'Copyright (C) 2018-2026 Quopt IT Services B.V.', 'View server logs');
        this.path = "ServerLogs";
    };

    ITSServerLogsEditor.prototype.init=function () {
    };

    ITSServerLogsEditor.prototype.hide= function () {
        $('#ServerLogsInterfaceSessionEdit').hide();
    };

    ITSServerLogsEditor.prototype.show=function () {
        $('#NavbarsAdmin').show();
        $('#NavbarsAdmin').visibility = 'visible';
        $('#NavBarsFooter').show();
        $('#ServerLogsInterfaceSessionEdit').show();
        ITSInstance.UIController.initNavBar();

        this.LOG_HANDLER_BACKUP_COUNT = "";
        this.lastRefresh = new Date(2000,1,1);

        ITSInstance.JSONAjaxLoader('systemsettings/LOG_HANDLER_BACKUP_COUNT', this.LOG_HANDLER_BACKUP_COUNT, this.LogHandlerBackupCountLoaded.bind(this), this.ParsLoadedError.bind(this), ITSObject,
            0, 999, "", "N", "Y", "N");

        this.loadLogs();
    };

    ITSServerLogsEditor.prototype.LogHandlerBackupCountLoaded = function (newValue) {
        this.LOG_HANDLER_BACKUP_COUNT = newValue;
        // set this as max
        $('#ServerLogsDiv-HistoricCount')[0].setAttribute('max', newValue);
    };

    ITSServerLogsEditor.prototype.ParsLoadedError = function (xhr) {
        ITSInstance.UIController.showInterfaceAsWaitingOff();
        if (xhr.status != 404) {
            ITSInstance.UIController.showError("ITSServerLogsEditor.ParsLoadError", "The server settings could not be loaded at this moment.", '',
                'window.history.back();');
        }
    };

    ITSServerLogsEditor.prototype.logsLoadedError = function (xhr) {
        ITSInstance.UIController.showInterfaceAsWaitingOff();
        $('#ServerLogsDiv-Now').prop("checked",true)
        ITSInstance.UIController.showError("ITSServerLogsEditor.LogsLoadError", "The server logs could not be loaded at this moment.", '',
            'window.history.back();');
    };

    ITSServerLogsEditor.prototype.loadLogs = function () {
        ITSInstance.UIController.showInterfaceAsWaitingOn(0);
        if ( $('#ServerLogsDiv-Now').is(":checked") ) {
            ITSInstance.genericAjaxLoader('log/0/ALL', undefined,
                function(mydata, textStatus, xhr) {
                $('#ServerLogsDiv-LogText').val(mydata.join(''));
                this.logLines = mydata;
                ITSInstance.UIController.showInterfaceAsWaitingOff();
                if ( $('#ServerLogsDiv-AutoUpdate').is(":checked") ) { setTimeout(this.refreshLogs.bind(this), 30000); }
                }.bind(this), this.logsLoadedError,undefined,0,0,"",true)
        } else {
            $('#ServerLogsDiv-LogText').val('');
            ITSInstance.genericAjaxLoader('log/'+$('#ServerLogsDiv-HistoricCount').val()+'/ALL', undefined,
                function(mydata, textStatus, xhr) {
                $('#ServerLogsDiv-LogText').val(mydata.join(''));
                this.logLines = mydata;
                ITSInstance.UIController.showInterfaceAsWaitingOff();
                }.bind(this), this.logsLoadedError,undefined,0,0,"",true)
        }
    };

    ITSServerLogsEditor.prototype.refreshLogs = function () {
        var dateNow = new Date();
        if ((Math.abs(dateNow.getTime() - this.lastRefresh) ) > 29000) {
            this.lastRefresh = dateNow;
            if ($('#ServerLogsDiv-AutoUpdate').is(':visible')) {
                if ($('#ServerLogsDiv-AutoUpdate').is(':checked')) {
                    ITSLogger.logMessage(logLevel.INFO,'Update logs check')
                    setTimeout(this.refreshLogs.bind(this), 30000);
                    if ($('#ServerLogsDiv-Now').is(":checked")) { // only update when current log is active
                        $('#ServerLogsDiv-LogText').scrollTop(this.logLines.length * 999);

                        lastLineFound = "ALL";
                        lastLineCounter = this.logLines.length - 1;
                        lastLine = this.logLines[lastLineCounter];
                        while (lastLine.indexOf('ITR') != 0 && lastLineCounter > 0) {
                            lastLine = this.logLines[lastLineCounter];
                            lastLineCounter--;
                        }

                        if (lastLine.indexOf('ITR') == 0 && lastLineCounter > 0) {
                            lastLineFound = lastLine.substring(4, 23);
                        }

                        ITSInstance.genericAjaxLoader('log/0/' + lastLineFound, undefined,
                            function (mydata, textStatus, xhr) {
                                this.logLines = this.logLines.concat(mydata);
                                $('#ServerLogsDiv-LogText').val(this.logLines.join(''));
                                $('#ServerLogsDiv-LogText').scrollTop(this.logLines.length * 999);
                            }.bind(this), this.logsLoadedError, undefined, 0, 0, "", true)
                    }
                }
            }
        }
    };

    // register the portlet
    ITSInstance.ServerLogsController = new ITSServerLogsEditor();
    ITSInstance.UIController.registerEditor(ITSInstance.ServerLogsController);

    // translate the portlet
    ITSInstance.translator.translateDiv("#ServerLogsInterfaceSessionEdit");
})()// IIFE