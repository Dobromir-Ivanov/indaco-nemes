"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = Object.setPrototypeOf ||
        ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
        function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
//@include "../controller/controller.js"
var controller_1 = require("../controller/controller");
var navigation_1 = require("./../../navigation/navigation");
// Notifier
//@include "../../services/notifier.js"
var notifier_1 = require("../../services/notifier");
//@include "../../config/ui-configuration.js"
var ui_configuration_1 = require("../../config/ui-configuration");
var HomeCtrl = /** @class */ (function (_super) {
    __extends(HomeCtrl, _super);
    function HomeCtrl(view, messageLogger, user, dataService, iconBox) {
        var _this = _super.call(this, view, messageLogger) || this;
        _this.user = user;
        _this.user.isConnected = (_this.user.isConnected === true) ? true : false;
        _this.dataService = dataService;
        _this.iconBox = iconBox;
        _this.$scope = _this.setScope();
        _this.messageLogger.setWidth(445);
        notifier_1.Notifier.setMessageLogger(_this.messageLogger);
        HomeCtrl.self = _this;
        return _this;
    }
    HomeCtrl.prototype.setScope = function () {
        var _this = this;
        var $scope = {};
        /**
         * Set variables
         */
        $scope.title = ui_configuration_1.UiConfiguration.Home.title;
        $scope.banner = ui_configuration_1.UiConfiguration.Home.banner;
        $scope.messageLogger = this.messageLogger;
        $scope.publicIcon = ui_configuration_1.UiConfiguration.Home.navigation.publication;
        $scope.loadExternalFileIcon = ui_configuration_1.UiConfiguration.Home.navigation.loadExternalFile;
        $scope.iconBox = this.iconBox;
        /**
         * Set functions
         */
        $scope.paginationOptions = function () {
        };
        /**
         * Set buttons events
         */
        $scope.publicationBtn = function () {
            CloseWindow('HomeView');
            navigation_1.Navigation.route.publication_view();
        };
        $scope.loadExternalFileBtn = function () {
            CloseWindow('HomeView');
            navigation_1.Navigation.route.load_external_file_view();
        };
        $scope.connectBtn = function () {
            var connectValue;
            try {
                _this.user.isConnected = _this.dataService.connectToServer();
                notifier_1.Notifier.messageLog(i18n.__('Connection to server is open!'));
                connectValue = true;
            }
            catch (error) {
                connectValue = false;
                notifier_1.Notifier.messageLog(error);
            }
            _this.enabledElements(connectValue);
        };
        return $scope;
    };
    HomeCtrl.prototype.enabledButtons = function (value) {
        var publicationBtn = q.get({ id: 'publicationBtn' });
        publicationBtn.enabled = value;
    };
    HomeCtrl.prototype.enabledConnectedIcons = function (value) {
        this.iconBox.updateIcons(value);
    };
    HomeCtrl.prototype.enabledElements = function (connectValue) {
        this.enabledButtons(connectValue);
        this.enabledConnectedIcons(connectValue);
    };
    HomeCtrl.prototype.showView = function () {
        this.view.render(this.$scope);
        this.enabledElements(this.user.isConnected);
    };
    return HomeCtrl;
}(controller_1.Controller));
exports.HomeCtrl = HomeCtrl;
