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
//@include "../../config/ui-configuration.js"
var ui_configuration_1 = require("../../config/ui-configuration");
var notifier_1 = require("../../services/notifier");
//@include "../controller/controller.js"
var controller_1 = require("../controller/controller");
var navigation_1 = require("../../navigation/navigation");
var fs_1 = require("../../modules/fs/fs");
var LoadExternalFileCtrl = /** @class */ (function (_super) {
    __extends(LoadExternalFileCtrl, _super);
    function LoadExternalFileCtrl(view, messageLogger, option, engine) {
        var _this = _super.call(this, view, messageLogger) || this;
        _this.selectExternalFile = null;
        _this.selectDigitalAssetDirectory = null;
        _this.option = option;
        _this.engine = engine;
        _this.messageLogger.setWidth(290);
        notifier_1.Notifier.setMessageLogger(_this.messageLogger);
        _this.$scope = _this.setScope();
        return _this;
    }
    LoadExternalFileCtrl.prototype.setScope = function () {
        var _this = this;
        var $scope = {};
        /**
         * Set variables
         */
        $scope.title = ui_configuration_1.UiConfiguration.Home.title + ' - Load External File';
        $scope.banner = ui_configuration_1.UiConfiguration.Home.banner;
        $scope.messageLogger = this.messageLogger;
        /**
         * Set buttons events
         */
        $scope.selectExternalLayoutBtn = function () {
            var selectFile = File.openDialog('Select external layout') || null;
            if (selectFile) {
                q.get({ id: 'select_external_layout' }).text = selectFile.name;
            }
            _this.selectExternalFile = selectFile;
        };
        $scope.selectImagesFolderBtn = function () {
            var selectFolder = Folder.selectDialog('Select Images Folder') || null;
            if (selectFolder) {
                q.get({ id: 'select_images_folder' }).text = selectFolder.name;
            }
            _this.pagintationSettings = {
                imagesFolder: selectFolder.fullName
            };
        };
        $scope.paginationBtn = function () {
            _this.goToPaginationEngine();
        };
        $scope.exitBtn = function () {
            _this.exit();
        };
        return $scope;
    };
    LoadExternalFileCtrl.prototype.goToPaginationEngine = function () {
        try {
            this.validationExistsSelectFile();
            var layout = this.getSelectLayoutData();
            CloseWindow('LoadExternalFileView');
            this.engine.pagination(layout, this.pagintationSettings).build();
        }
        catch (error) {
            notifier_1.Notifier.messageLog(error);
        }
    };
    LoadExternalFileCtrl.prototype.getSelectLayoutData = function () {
        return fs_1.FS.readJSON(this.selectExternalFile);
    };
    // validation : select digital asset directory
    LoadExternalFileCtrl.prototype.validationSelectDigitalAssetDirectory = function (withoutDigitalAssetBtn) {
        if (!this.selectDigitalAssetDirectory && !withoutDigitalAssetBtn) {
            throw 'Select, digital asset directory!';
        }
    };
    // validation : exists select file
    LoadExternalFileCtrl.prototype.validationExistsSelectFile = function () {
        if (!this.selectExternalFile) {
            throw 'Select layout file!';
        }
    };
    LoadExternalFileCtrl.prototype.exit = function () {
        CloseWindow('LoadExternalFileView');
        navigation_1.Navigation.route.home_view();
    };
    LoadExternalFileCtrl.prototype.showView = function () {
        this.view.render(this.$scope);
    };
    return LoadExternalFileCtrl;
}(controller_1.Controller));
exports.LoadExternalFileCtrl = LoadExternalFileCtrl;
