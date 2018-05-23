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
        var UserProject = [{
                id: 0,
                name: 'PROJECT-1',
                creationData: '11/05/20018'
            }, {
                id: 1,
                name: 'PROJECT-2',
                creationData: '11/05/20018'
            }, {
                id: 2,
                name: 'PROJECT-3',
                creationData: '11/05/20018'
            }];
        return UserProject;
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
            connectToServer: this.directory + '/connect/server'
        };
        return route;
    };
    return DataService;
}());
exports.DataService = DataService;
