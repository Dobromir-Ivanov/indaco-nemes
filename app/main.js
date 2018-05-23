"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// library 
//@include "./vendor/json/json.js"
//@include "./vendor/Jind/core.js"
var core_1 = require("./vendor/Jind/core");
//@include "./i18n/i18n.js"
var i18n_1 = require("./i18n/i18n");
/**
 * include global library
 * @var _ : UI
 * @var q : UiQuery
 * @var http : Http
 */
var _ = core_1.Jind.UI;
var q = core_1.Jind.UiQuery;
var http = core_1.Jind.Http;
var i18n = new i18n_1.I18n();
//i18n.setLocale('en');
i18n.setLocale('it');
/**
* include global functions
* - view functions
*/
//@include "./views/common/functions/common-views-functions.js"
/**
 * include global variables
 * - WorkEnvironmentIsDevelopment
 */
var WorkEnvironmentIsDevelopment = true;
// Navigation
//@include "./navigation/navigation.js"
var navigation_1 = require("./navigation/navigation");
navigation_1.Navigation.route.home_view();
//Navigation.route.load_external_file_view();
//Navigation.route.publication_view(); 
