"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * @description Get Data from server
 * @method connected()
 * @author Dobromir Ivanov
 */
var DataService = /** @class */ (function () {
    function DataService(http, config) {
        this.http = http;
        this.host = config.host;
        this.directory = config.directory;
        this.authentication = config.key;
        this.route = this.setRoute();
    }
    DataService.prototype.connectToServer = function () {
        var respons = false;
        var url = {
            host: this.host,
            key: this.authentication,
            route: this.route.connectToServer
        };
        this.http.get(url, function (res) {
            respons = res.status;
        });
        return respons;
    };
    DataService.prototype.getUserProjects = function () {
        var userProjects = [];
        var url = {
            host: this.host,
            key: this.authentication,
            route: this.route.getProjects
        };
        this.http.get(url, function (res) {
            userProjects = res;
        });
        return userProjects;
    };
    DataService.prototype.getSelectLayout = function (userProjectId) {
        var layoutData;
        if (userProjectId == undefined || userProjectId == null) {
            throw "ID projects is not select!";
        }
        var url = {
            host: this.host,
            key: this.authentication,
            route: this.route.getSelectLayout + ("/?id=" + userProjectId)
        };
        this.http.get(url, function (res) {
            layoutData = res;
        });
        return layoutData;
    };
    DataService.prototype.setRoute = function () {
        var route = {
            connectToServer: this.directory + '/connect/server',
            getProjects: this.directory + '/nemes/get_projects',
            getSelectLayout: this.directory + '/nemes/create_json_indesign'
        };
        return route;
    };
    return DataService;
}());
exports.DataService = DataService;
