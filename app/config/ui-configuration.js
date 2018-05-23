"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var UiConfiguration = /** @class */ (function () {
    function UiConfiguration() {
    }
    UiConfiguration.Home = {
        title: "InDaCo",
        banner: GLOBAL_VARIABLES.app_assets__path + "IndacoHomeBanner.jpg",
        navigation: {
            publication: GLOBAL_VARIABLES.app_assets__path + "icn-database.idrc",
            loadExternalFile: GLOBAL_VARIABLES.app_assets__path + "icon-import-file.idrc"
        }
    };
    UiConfiguration.Publication = {
        title: "IéS",
        banner: GLOBAL_VARIABLES.app_assets__path + "/IesHomeBanner.jpg"
    };
    return UiConfiguration;
}());
exports.UiConfiguration = UiConfiguration;
