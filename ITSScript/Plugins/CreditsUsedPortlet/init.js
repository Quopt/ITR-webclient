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
//# sourceURL=CreditsUsedPortlet/init.js

(function() { // iife to prevent pollution of the global memspace
    $.get(ITSJavaScriptVersion + '/Plugins/CreditsUsedPortlet/portlet.html', function (htmlLoaded) {
        // init the portlet
        var ITSPortletCreditManagement = {
            info: new ITSPortletAndEditorRegistrationInformation('8ce5ec6e-c125-4d15-ba41-b67740ef0453', 'Credits used portlet', '1.0', 'Copyright (C) 2018-2026 Quopt IT Services B.V.', 'Shows credit usage of the company and remaining credit units.'),
            defaultShowOrder : 120,
            html : htmlLoaded,
            addToInterface : function () {
                AdminInterfaceCreditManagementPortletDiv = $('<div class="col-md-4" id="AdminInterfaceCreditManagement" style="display:none">');
                $('#AdminInterfacePortlets').append(AdminInterfaceCreditManagementPortletDiv);
                $('#AdminInterfaceCreditManagement').append(this.html);
            },
            afterOfficeLogin: function () {
                ITSLogger.logMessage(logLevel.INFO,'Init portlet credit management');
                ITSInstance.MessageBus.subscribe("CurrentCompany.Refreshed", ITSInstance.portletCreditManagement.init_after_load);
                ITSInstance.portletCreditManagement.init_after_load();
            },
            init_after_load: function () {
                if (ITSInstance.companies.currentCompany) {
                    ITSInstance.companies.currentCompany.reloadCreditUsagesPerMonth(
                        ITSInstance.portletCreditManagement.creditUsagesLoaded,
                        ITSInstance.portletCreditManagement.creditUsagesError);
                    ITSInstance.portletCreditManagement.currentCompanyLoaded();
                    ITSInstance.portletCreditManagement.checkCreditWarning();
                }
            },
            hide: function () {
                $("#AdminInterfaceCreditManagement").css("display", "none");
                $('#AdminInterfaceCreditManagement').hide();
            },
            show: function () {
                $("#AdminInterfaceCreditManagement").css("display", "block");
                $('#AdminInterfaceCreditManagement').show();
            },
            currentCompanyLoaded: function () {
                $('#AdminInterfaceCreditManagementBodyAmount').text(ITSInstance.companies.currentCompany.CurrentCreditLevel);
                try{
                  if (ITSInstance.users.currentUser.HasPersonalCreditPool) {
                      $('#AdminInterfaceCreditManagementBodyAmount').text(ITSInstance.users.currentUser.CurrentPersonalCreditLevel);
                  }
                } catch(err) {};
            },
            creditUsagesLoaded: function () {
                ITSLogger.logMessage(logLevel.INFO,'Portlet credit usages loaded');
                try {
                // init the graph
                $('#AdminInterfaceCreditManagementChart').empty();
                if (ITSInstance.companies.currentCompany.CreditUsagesPerMonth.length > 0) {
                        var ctx = $("#AdminInterfaceCreditManagementChart");

                        Chart.scaleService.updateScaleDefaults('linear', {
                            ticks: {
                                beginAtZero: true
                            }
                        });
                        Chart.defaults.global.defaultFontSize = 14;
                        Chart.defaults.global.animation.duration = 2000;

                        var adminInterfaceCreditManagementChart = new Chart(ctx, {
                            type: 'line',
                            data: {
                                labels: ["", "", "", "", "", "", ""],
                                datasets: [
                                    {
                                        label: ITSInstance.translator.getTranslatedString('CreditsUsedPortlet', 'GraphHeader', 'Credit usage (ticks)'),
                                        data: [0, 0, 0, 0, 0, 0, 0],
                                        pointRadius: 3,
                                        borderWidth: 1
                                    }]
                            },
                            options: {
                                scales: {
                                    yAxes: [{
                                        ticks: {
                                            beginAtZero: true
                                        }
                                    }],
                                    xAxes: [{
                                        ticks: {
                                            autoSkip: false
                                        }
                                    }]
                                }
                            }
                        });


                        adminInterfaceCreditManagementChart.chart.config.data.labels.length = 0;
                        adminInterfaceCreditManagementChart.chart.config.data.datasets[0].data.length = 0;
                        for (i = 0; (i < 6) && (i < ITSInstance.companies.currentCompany.CreditUsagesPerMonth.length); i++) {
                            adminInterfaceCreditManagementChart.data.labels[6 - i] = ITSInstance.companies.currentCompany.CreditUsagesPerMonth[i].year + '/' + ITSInstance.companies.currentCompany.CreditUsagesPerMonth[i].month;
                            adminInterfaceCreditManagementChart.chart.config.data.datasets[0].data[6 - i] = ITSInstance.companies.currentCompany.CreditUsagesPerMonth[i].ticks;
                        }
                        adminInterfaceCreditManagementChart.data.labels[0] = '';
                        adminInterfaceCreditManagementChart.chart.config.data.datasets[0].data[0] = 0;
                        adminInterfaceCreditManagementChart.update();
                    }
                } catch (err) {
                    ITSLogger.logMessage(logLevel.ERROR,'CreditsUsedPortlet, creating graph failed : ' + err.message);
                }
            },
            creditUsagesError: function () {
                ITSLogger.logMessage(logLevel.INFO,'Portlet credit usages loading gives error');
            },
            loadPortletWhenCompanyKnown : function () {
                if ((ITSInstance.users.currentUser.IsOrganisationSupervisor) || (ITSInstance.users.currentUser.IsMasterUser) || (ITSInstance.users.currentUser.MayOrderCredits)) {
                    $('#AdminInterfaceCreditManagementOrderButton').hide();
                    ITSInstance.portletCreditManagement.show();
                    ITSInstance.portletCreditManagement.init_after_load();
                    $('#AdminInterfaceCreditManagementViewButton').show();
                    if (ITSInstance.users.currentUser.MayOrderCredits) $('#AdminInterfaceCreditManagementOrderButton').show();
                    ITSInstance.MessageBus.subscribe("CurrentCompany.Refreshed", ITSInstance.portletCreditManagement.init_after_load);

                }
            },
            checkCreditWarning : function () {
                if (typeof ITSInstance.portletCreditManagement.lastCreditWarningCheck == "undefined") {
                    ITSInstance.portletCreditManagement.lastCreditWarningCheck = new Date('2000-01-01').valueOf();
                }

                var currentDateTime = new Date().valueOf();

                if ( ITSInstance.portletCreditManagement.lastCreditWarningCheck < currentDateTime) {
                    setTimeout(ITSInstance.portletCreditManagement.checkCreditWarning, 2000);
                    ITSInstance.portletCreditManagement.lastCreditWarningCheck = currentDateTime + 1999;
                }

                if (ITSInstance.companies.currentCompany) {
                    if (ITSInstance.companies.currentCompany.CurrentCreditLevel < ITSInstance.companies.currentCompany.LowCreditWarningLevel) {
                        $('#AdminInterfaceCreditManagementLowCreditsWarning').show();
                        if ($('#AdminInterfaceCreditManagementLowCreditsWarning').hasClass('alert-danger')){
                            $('#AdminInterfaceCreditManagementLowCreditsWarning').removeClass('alert-danger');
                            $('#AdminInterfaceCreditManagementLowCreditsWarning').addClass('alert-info');
                            $('#AdminInterfaceCreditManagementLowCreditsWarning').removeClass('alert-link');
                        } else {
                            $('#AdminInterfaceCreditManagementLowCreditsWarning').removeClass('alert-info');
                            $('#AdminInterfaceCreditManagementLowCreditsWarning').addClass('alert-danger');
                            $('#AdminInterfaceCreditManagementLowCreditsWarning').addClass('alert-link');
                        }
                    } else {
                        $('#AdminInterfaceCreditManagementLowCreditsWarning').hide();
                    }
                }
            }
        }

        // register the portlet
        ITSInstance.portletCreditManagement = Object.create(ITSPortletCreditManagement);
        ITSInstance.UIController.registerPortlet(ITSInstance.portletCreditManagement);
        ITSInstance.portletCreditManagement.hide();

        ITSInstance.MessageBus.subscribe("CurrentUser.Loaded", function () {
            setTimeout(ITSInstance.portletCreditManagement.loadPortletWhenCompanyKnown,1000);
        }, true);


        })

})() // iife