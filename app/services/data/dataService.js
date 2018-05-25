"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * @description Get Data from server
 * @method connected()
 * @author Dobromir Ivanov
 */
var DataService = /** @class */ (function () {
    function DataService(config) {
        this.host = config.authenticationPermission.host;
        this.directory = config.authenticationPermission.directory;
        this.authentication = config.authenticationPermission.key;
        this.route = this.setRoute();
    }
    DataService.prototype.connectToServer = function () {
        var respons;
        var url = {
            host: this.host,
            key: this.authentication,
            route: this.route.connectToServer
        };
        http.get(url, function (res) {
            respons = res.status;
        });
        return respons;
    };
    DataService.prototype.getUserProjects = function () {
        var userProjects = null;
        var url = {
            host: this.host,
            key: this.authentication,
            route: this.route.getProjects
        };
        http.get(url, function (res) {
            userProjects = res;
        });
        // validation
        if (userProjects != null) {
            for (var i = 0; i < userProjects.length; i++) {
                if (userProjects[i].hasOwnProperty('linked_file') && userProjects[i].linked_file == '') {
                    userProjects[i].linked_file = null;
                }
            }
        }
        return userProjects;
    };
    DataService.prototype.getSelectProject = function (userProjectId) {
        var LayoutData = {
            documentPreferences: {},
            styles: {},
            masters: [],
            content: []
        };
        return LayoutData;
    };
    DataService.prototype.setRoute = function () {
        var route = {
            connectToServer: this.directory + '/connect/server',
            getProjects: this.directory + '/nemes/get_projects'
        };
        return route;
    };
    return DataService;
}());
exports.DataService = DataService;
