// library 
//@include "./vendor/json/json.js"
//@include "./vendor/Jind/core.js"
import { Jind } from './vendor/Jind/core';
//@include "./i18n/i18n.js"
import { I18n } from './i18n/i18n';

/**
 * include global library
 * @var _ : UI
 * @var q : UiQuery
 * @var http : Http
 */


 var _ = Jind.UI;
 var q = Jind.UiQuery;
 var http = Jind.Http;
 var i18n = new I18n();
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
 var WorkEnvironmentIsDevelopment: boolean = true;

// Navigation
//@include "./navigation/navigation.js"
import { Navigation } from './navigation/navigation';


Navigation.route.home_view();
//Navigation.route.load_external_file_view();
//Navigation.route.publication_view();