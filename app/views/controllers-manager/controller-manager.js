"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//@include "../../user/user.js"
var user_1 = require("../../user/user");
//@include "../common/options-pagination/options-pagination.js"
var options_pagination_1 = require("../common/options-pagination/options-pagination");
//@include "../../vendor/pagination-engine/PaginationEngine.js"
var PaginationEngine_1 = require("../../vendor/pagination-engine/PaginationEngine");
//include  services
//@include "../../services/data/dataService.js"
var dataService_1 = require("../../services/data/dataService");
//import { Navigation } from './navigation';
//@include "../common/message-logger/messageLogger.js"
var messageLogger_1 = require("../common/message-logger/messageLogger");
//@include "../common/icon-box/iconBox.js"
var iconBox_1 = require("../common/icon-box/iconBox");
//@include "../../modules/fs/fs.js"
var fs_1 = require("../../modules/fs/fs");
//@include './all-controlers/all-controlers.js'
var all_controlers_1 = require("./all-controlers/all-controlers");
//@include './all-views/all-views.js'
var all_views_1 = require("./all-views/all-views");
var ControllerManager = /** @class */ (function () {
    function ControllerManager() {
        var apiConfig = fs_1.FS.readJSON(File(GLOBAL_VARIABLES.app_config_path + '/api_config.cnf'));
        var dataServiceConf = {
            host: apiConfig.authenticationPermission.host,
            directory: apiConfig.authenticationPermission.directory,
            key: apiConfig.authenticationPermission.key
        };
        // http is a global module, declared to main.ts
        this.dataService = new dataService_1.DataService(http, dataServiceConf);
        this.user = new user_1.User();
        this.messageLogger = new messageLogger_1.MessageLogger();
        this.IconBox = new iconBox_1.IconBox();
        this.PaginationEngine = new PaginationEngine_1.PaginationEngine();
    }
    ControllerManager.prototype.Home = function () {
        var homeView = new all_controlers_1.HomeCtrl(new all_views_1.HomeView, this.messageLogger, this.user, this.dataService, this.IconBox);
        homeView.showView();
    };
    ControllerManager.prototype.Publication = function () {
        var publicationView = new all_controlers_1.PublicationCtrl(new all_views_1.PublicationView, this.messageLogger, this.user, this.dataService, this.PaginationEngine);
        publicationView.showView();
    };
    ControllerManager.prototype.LoadExternalFile = function () {
        var loadExternalFileView = new all_controlers_1.LoadExternalFileCtrl(new all_views_1.LoadExternalFileView, this.messageLogger, new options_pagination_1.OptionsPagination(), this.PaginationEngine);
        loadExternalFileView.showView();
    };
    return ControllerManager;
}());
exports.ControllerManager = ControllerManager;
