"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//@include "./navigationRoute.js"
var navigationRoute_1 = require("./navigationRoute");
//@include "../views/controllers-manager/controller-manager.js"
var controller_manager_1 = require("../views/controllers-manager/controller-manager");
var Navigation = /** @class */ (function () {
    function Navigation() {
    }
    Navigation.route = new navigationRoute_1.NavigationRoute(new controller_manager_1.ControllerManager());
    return Navigation;
}());
exports.Navigation = Navigation;
