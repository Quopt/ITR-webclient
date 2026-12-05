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
//# sourceURL=SessionViewAnswers/init.js

(function() { // iife to prevent pollution of the global memspace

// add the portlet at the proper place, add portlet.html to AdminInterfacePortlets
    var EditorDiv = $('<div class="container-fluid" id="SessionViewAnswersInterfaceSessionEdit" style="display: none;">');
    $('#ITSMainDiv').append(EditorDiv);

    $(EditorDiv).load(ITSJavaScriptVersion + '/Plugins/SessionViewAnswers/editor.html', function () {
       // things to do after loading the html
        ITSInstance.translator.translateDiv("#SessionViewAnswersInterfaceSessionEdit");
    });

    var ITSSessionViewAnswersEditor = function () {
        this.info = new ITSPortletAndEditorRegistrationInformation('a45c8b40-e34b-4f47-9c1b-e8598c0ae8ea', 'SessionViewAnswers editor', '1.0', 'Copyright (C) 2018-2026 Quopt IT Services B.V.', 'View the answers of a test in a session');
        this.path = "SessionViewAnswers";
        this.currentSession = {};
    };

    ITSSessionViewAnswersEditor.prototype.init=function () {

    };

    ITSSessionViewAnswersEditor.prototype.hide= function () {
        $('#SessionViewAnswersInterfaceSessionEdit').hide();
    };

    ITSSessionViewAnswersEditor.prototype.show=function () {
        if ((getUrlParameterValue('SessionID')) && (getUrlParameterValue('SessionTestID'))) {
            this.SessionID = getUrlParameterValue('SessionID');
            this.SessionTestID = getUrlParameterValue('SessionTestID');
            this.checkAnswers = "";
            if (getUrlParameterValue('checkAnswers')) this.checkAnswers = getUrlParameterValue('checkAnswers');
            $('#NavbarsAdmin').show();
            $('#NavbarsAdmin').visibility = 'visible';
            $('#NavBarsFooter').show();
            $('#SessionViewAnswersInterfaceSessionEdit').show();
            ITSInstance.UIController.initNavBar();

            if (!ITSInstance.companies.currentCompany.detailsLoaded) {
                setTimeout(this.show.bind(this),1000);
                return;
            }

            // make sure the overview of test questions are removed when back is pressed
            $(window).off('popstate');
            $(window).on('popstate', function (e) {
                $("#SessionViewAnswersInterfaceEditTestAnswers").empty();
            });

            // show progress bar
            ITSInstance.UIController.showInterfaceAsWaitingOn(0);
            if ((!this.currentSession) || (this.currentSession.ID != this.SessionID)) {
                // load the session
                this.currentSession = ITSInstance.candidateSessions.newCandidateSession();
                this.currentSession.loadSession(this.SessionID, this.sessionLoaded.bind(this), this.sessionLoadError.bind(this));
            } else {
                setTimeout(this.sessionLoaded.bind(this),1);
            }
        }
        else // no parameter will not work for this screen
        {
            ITSInstance.UIController.activateScreenPath('Switchboard');
        }
    };

    ITSSessionViewAnswersEditor.prototype.sessionLoaded =function () {
        // try to locate the test id in the session
        var ct = {};
        var found = -1;
        for (var i=0; i < this.currentSession.SessionTests.length; i++) {
            ct = this.currentSession.SessionTests[i];
            if (ct.ID == this.SessionTestID) {
                found = i;
                break;
            }
        }
        this.currentTestIndex = found;
        if (found == -1 ) {
            this.sessionLoadError();
        } else {
            // score and norm test
            //this.currentSession.SessionTests[found].calculateScores(true,true);

            // setup the autosave support in the test taking controller for non test taking controller saves
            ITSInstance.testTakingController.autoStoreSessionTest =  this.saveTestResults.bind(this);

            // generate the test answers overview
            var PnPchecker = "";
            if (this.checkAnswers != "") {PnPchecker = true;}
            this.genNumber = "" + getNewSimpleGeneratorNumber('SessionViewAnswersInterfaceEdit_gen', 9999)

            $("#SessionViewAnswersInterfaceEditTestAnswers").empty();
            this.currentSession.SessionTests[found].testDefinition.generateQuestionOverview( "SessionViewAnswersInterfaceEditTestAnswers",
                this.currentSession.SessionTests[found].Results, true, "_" + this.checkAnswers + this.genNumber,
                this.currentSession, this.currentSession.SessionTests[found], this.currentSession.Person);


            // disable all controls
            if (!PnPchecker) {
                $("#SessionViewAnswersInterfaceEditTestAnswers *").attr("disabled", true);
            } else {
                // add a save button
                $("#SessionViewAnswersInterfaceEditTestAnswers").append ('<button type="button" class="btn btn-default btn-success" id="SessionViewAnswersInterfaceEditTestAnswers_saveButton" onclick="ITSInstance.SessionViewAnswersSessionController.saveTestResults();"><i id="SessionViewAnswersInterfaceEditTestAnswers-saveIcon" class="fa fa-fw fa-thumbs-up"></i> <span id="SessionViewAnswersInterfaceEditTestAnswers-saveButtonLabel">Save changes</span></button>');
                $("#SessionViewAnswersInterfaceEditTestAnswers").append ('<button type="button" class="btn btn-default btn-success" id="SessionViewAnswersInterfaceEditTestAnswers_saveAndBackButton" onclick="ITSInstance.SessionViewAnswersSessionController.saveTestResults(true);"><i id="SessionViewAnswersInterfaceEditTestAnswers-saveAndBackIcon" class="fa fa-fw fa-thumbs-up"></i> <span id="SessionViewAnswersInterfaceEditTestAnswers-saveAndBackButtonLabel">Save changes & back</span></button>');
                ITSInstance.translator.translateDiv("#SessionViewAnswersInterfaceSessionEdit");
            }
        }
        ITSInstance.UIController.showInterfaceAsWaitingOff();
        ITSInstance.UIController.showInterfaceAsWaitingOffForceShow();
    };

    ITSSessionViewAnswersEditor.prototype.saveTestResults = function (goBack) {
        var oneday = new Date();
        oneday.setHours(oneday.getHours() - 24);
        this.goBack = goBack;
        if ( (this.currentSession.SessionTests[this.currentTestIndex].TestEnd < new Date(2001,1,1) ) ||
            (this.currentSession.SessionTests[this.currentTestIndex].testDefinition.Costs <= 0) ||
            (this.currentSession.SessionTests[this.currentTestIndex].TestEnd >= oneday) ) {
                // this.currentTestDefinition.screens[this.currentSessionTest.CurrentPage].updateResultsStorageFromDivs(this.currentSessionTest.Results);
                this.currentSession.SessionTests[this.currentTestIndex].testDefinition.updateResultsStorageFromQuestionOverview("SessionViewAnswersInterfaceEditTestAnswers",
                    this.currentSession.SessionTests[this.currentTestIndex].Results, true, "_" + this.checkAnswers + this.genNumber);
                $('#SessionViewAnswersInterfaceEditTestAnswers-saveIcon')[0].outerHTML = "<i id='SessionViewAnswersInterfaceEditTestAnswers-saveIcon' class='fa fa-fw fa-life-ring fa-spin fa-lg'></i>";
                this.currentSession.SessionTests[this.currentTestIndex].saveToServer( this.saveSessionTestOK.bind(this), this.saveSessionTestError.bind(this) );
        } else {
            ITSInstance.UIController.showError("ITSSessionEditor.NoEditTest", "You cannot edit these results any more. Paid test results can only be edited for 24 hours.");
        }
    };

    ITSSessionViewAnswersEditor.prototype.saveSessionTestOK = function () {
        $('#SessionViewAnswersInterfaceEditTestAnswers-saveIcon')[0].outerHTML = "<i id='SessionViewAnswersInterfaceEditTestAnswers-saveIcon' class='fa fa-fw fa-thumbs-up'></i>";
        if (this.goBack) { window.history.back(); }
    };

    ITSSessionViewAnswersEditor.prototype.saveSessionTestError = function () {
        $('#SessionViewAnswersInterfaceEditTestAnswers-saveIcon')[0].outerHTML = "<i id='SessionViewAnswersInterfaceEditTestAnswers-saveIcon' class='fa fa-fw fa-thumbs-up'></i>";
        ITSInstance.UIController.showError("SessionViewAnswersEditor", "SaveTestFailed", "The test information could not be saved, please refresh your browser page and try again.");
    };

    ITSSessionViewAnswersEditor.prototype.sessionLoadError =function () {
        // go back to the previous page and show error
        ITSInstance.UIController.showInterfaceAsWaitingOff();
        ITSInstance.UIController.showError("SessionViewAnswersEditor", "SessionLoadingFailed", "The session could not be loaded, please refresh your browser page and try again.");
        history.back();
    };

    // register the portlet
    ITSInstance.SessionViewAnswersSessionController = new ITSSessionViewAnswersEditor();
    ITSInstance.UIController.registerEditor(ITSInstance.SessionViewAnswersSessionController);

    // register the menu items if applicable

})()// IIFE
