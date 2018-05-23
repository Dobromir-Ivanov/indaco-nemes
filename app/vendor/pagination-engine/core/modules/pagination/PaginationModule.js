"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//@include "./builder-layout/BuilderLayout.js"
var BuilderLayout_1 = require("./builder-layout/BuilderLayout");
//@include "./services/setting-pagination-service/setting-pagination-service.js"
var setting_pagination_service_1 = require("./services/setting-pagination-service/setting-pagination-service");
var PaginationModule = /** @class */ (function () {
    function PaginationModule(layout, paginationSettings) {
        this.layout = layout;
        var settingPagination = new setting_pagination_service_1.SettingPaginationService(paginationSettings);
        // sett. root document
        this.rootDocument = settingPagination.createNewDocument();
        if (!this.rootDocument.isValid || this.layout == undefined || this.layout == null) {
            return;
        }
        PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document = this.rootDocument;
        PAGINATION_ENGINE_GLOBAL_VARIABLES.layoutDocumentPreferences = this.layout.documentPreferences;
    }
    PaginationModule.prototype.build = function () {
        new BuilderLayout_1.BuilderLayout(this.layout, this.rootDocument);
    };
    return PaginationModule;
}());
exports.PaginationModule = PaginationModule;
