var GLOBAL_VARIABLES = /** @class */ (function () {
    function GLOBAL_VARIABLES() {
    }
    //static app_plugins_path: string;
    GLOBAL_VARIABLES.setAppRoute = function (path) {
        GLOBAL_VARIABLES.app_base_path = path;
        GLOBAL_VARIABLES.app_assets__path = GLOBAL_VARIABLES.app_base_path + '/app/assets/';
        GLOBAL_VARIABLES.app_config_path = GLOBAL_VARIABLES.app_base_path + '/app/config/';
        //GLOBAL_VARIABLES.app_plugins_path = GLOBAL_VARIABLES.app_base_path + '/app/plugins/';
    };
    return GLOBAL_VARIABLES;
}());
