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
//@include "../../config/ui-configuration.js"
var ui_configuration_1 = require("../../config/ui-configuration");
var notifier_1 = require("../../services/notifier");
var PublicationCtrl = /** @class */ (function (_super) {
    __extends(PublicationCtrl, _super);
    function PublicationCtrl(view, messageLogger, user, dataService, engine) {
        var _this = _super.call(this, view, messageLogger) || this;
        _this.user = user;
        _this.dataService = dataService;
        _this.engine = engine;
        _this.messageLogger.setWidth(837);
        notifier_1.Notifier.setMessageLogger(_this.messageLogger);
        _this.user.projects = dataService.getUserProjects();
        _this.$scope = _this.setScope();
        return _this;
    }
    PublicationCtrl.prototype.setScope = function () {
        var _this = this;
        var $scope = {};
        /**
         * Set variables
         */
        $scope.title = ui_configuration_1.UiConfiguration.Publication.title + '- Publication';
        $scope.banner = ui_configuration_1.UiConfiguration.Publication.banner;
        $scope.messageLogger = this.messageLogger;
        /**
         * Set buttons events
         */
        $scope.exitBtn = function () {
            CloseWindow('PublicationView');
            navigation_1.Navigation.route.home_view();
        };
        $scope.loadLayoutBtn = function () {
            var treeview = q.get({ id: 'treeview' });
            var selectProject = treeview.selection;
            if (selectProject != null) {
                for (var index = 0; index < treeview.children.length; index++) {
                    var element = treeview.children[index];
                    if (element.properties.linked_file != null) {
                        element.enabled = true;
                    }
                }
                selectProject.enabled = false;
                try {
                    _this.selectLayout = _this.dataService.getSelectLayout(selectProject.properties.id);
                }
                catch (error) {
                    notifier_1.Notifier.error(error);
                }
                // set visible on the options panel
                q.get({ id: 'options_panel' }).visible = (!!_this.selectLayout) ? true : false;
                q.get({ id: 'pagination_btn_panel' }).visible = (!!_this.selectLayout) ? true : false;
                notifier_1.Notifier.messageLogger.setTimeDuration(0);
                notifier_1.Notifier.messageLog(selectProject.properties.name + ' - ' + selectProject.properties.data);
            }
        };
        $scope.paginationBtn = function () {
            _this.goToPaginationEngine(_this.selectLayout, _this.paginationSettings);
        };
        $scope.selectImagesFolderBtn = function () {
            var selectFolder = Folder.selectDialog(i18n.__("Select images folder"));
            if (selectFolder != null) {
                q.get({ id: 'select_images_folder_text' }).text = selectFolder.fsName;
                _this.paginationSettings = {
                    imagesFolder: selectFolder.fsName
                };
            }
        };
        return $scope;
    };
    PublicationCtrl.prototype.goToPaginationEngine = function (selectLayout, paginationSettings) {
        if (selectLayout != null) {
            CloseWindow('PublicationView');
            this.engine.pagination(selectLayout, paginationSettings).build();
        }
        else {
            notifier_1.Notifier.error('Layout is null');
            notifier_1.Notifier.addErrors('Layout is null');
        }
    };
    ;
    PublicationCtrl.prototype.addUserProjectsFromTreeview = function () {
        var treeview = q.get({ id: 'treeview' });
        treeview.itemSize.height = 25;
        var projects = this.user.projects;
        // add all item from  tree view
        for (var i = 0; i < projects.length; i++) {
            var project = projects[i];
            if (project.linked_file == null) {
                project.name += " (" + i18n.__('empty') + ")";
            }
            var node = treeview.add('item', project.name);
            if (project.linked_file == null) {
                node.enabled = false;
                node.image = File(GLOBAL_VARIABLES.app_assets__path + "/empty_file_indesign.idrc");
            }
            else {
                node.image = File(GLOBAL_VARIABLES.app_assets__path + "/indesign.idrc");
            }
            node.properties = {
                id: project.id,
                name: project.name,
                data: project.created_at,
                linked_file: project.linked_file
            };
        }
    };
    PublicationCtrl.prototype.showView = function () {
        this.view.render(this.$scope);
        this.addUserProjectsFromTreeview();
    };
    return PublicationCtrl;
}(controller_1.Controller));
exports.PublicationCtrl = PublicationCtrl;
