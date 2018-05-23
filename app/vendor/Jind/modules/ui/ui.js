"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//@include './core/classes/ui-query.js'
//@include './core/classes/ui-indesign.js'
var ui_query_1 = require("./core/classes/ui-query");
var ui_indesign_1 = require("./core/classes/ui-indesign");
exports.UI = ui_indesign_1.UiIndesign(ui_query_1.Query);
exports.UiQuery = ui_query_1.Query;
