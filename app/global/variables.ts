class GLOBAL_VARIABLES {
    static app_base_path: string;
    static app_assets__path: string;
    static app_config_path: string;
    //static app_plugins_path: string;

    static setAppRoute(path: string):void {
        GLOBAL_VARIABLES.app_base_path = path;
        GLOBAL_VARIABLES.app_assets__path = GLOBAL_VARIABLES.app_base_path + '/app/assets/';
        GLOBAL_VARIABLES.app_config_path = GLOBAL_VARIABLES.app_base_path + '/app/config/';
        //GLOBAL_VARIABLES.app_plugins_path = GLOBAL_VARIABLES.app_base_path + '/app/plugins/';
    }
}