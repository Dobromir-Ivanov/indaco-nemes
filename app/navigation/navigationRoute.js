"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var NavigationRoute = /** @class */ (function () {
    function NavigationRoute(Controller) {
        // home view
        this.home_view = function () {
            Controller.Home();
        };
        // publication view
        this.publication_view = function () {
            Controller.Publication();
        };
        // load external file view
        this.load_external_file_view = function () {
            Controller.LoadExternalFile();
        };
    }
    return NavigationRoute;
}());
exports.NavigationRoute = NavigationRoute;
