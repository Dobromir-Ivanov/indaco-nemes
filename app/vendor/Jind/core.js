"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// UI
//@include "./modules/ui/ui.js"
var ui_1 = require("./modules/ui/ui");
//include "./modules/ui/core.js"
// Http
//@include "./modules/socket/http.js"
var http_1 = require("./modules/socket/http");
var Jind = /** @class */ (function () {
    function Jind() {
    }
    Jind.extends = function (obj, extensions) {
        for (var key in extensions) {
            obj[key] = new extensions[key](obj, key);
        }
    };
    //static UI: UI = new UI();
    Jind.UI = ui_1.UI;
    Jind.UiQuery = ui_1.UiQuery;
    Jind.Http = new http_1.Http();
    return Jind;
}());
exports.Jind = Jind;
