import { IControllerMenager } from '../../interfaces/controllers-manager/controller-menager-interface';
import { IDataService, IDataServiceConfiguration } from '../../interfaces/data-service/data-service-interface';
import { IUser } from '../../interfaces/user/user-interface';

//@include "../../user/user.js"
import { User } from '../../user/user';

//@include "../common/options-pagination/options-pagination.js"
import { OptionsPagination } from '../common/options-pagination/options-pagination';

//@include "../../vendor/pagination-engine/PaginationEngine.js"
import { PaginationEngine } from '../../vendor/pagination-engine/PaginationEngine';

//include  services

//@include "../../services/data/dataService.js"
import { DataService } from '../../services/data/dataService';

//import { Navigation } from './navigation';

//@include "../common/message-logger/messageLogger.js"
import { MessageLogger } from '../common/message-logger/messageLogger';

//@include "../common/icon-box/iconBox.js"
import { IconBox } from '../common/icon-box/iconBox';
import { IController } from '../../interfaces/controller/controller-interface';

//@include "../../modules/fs/fs.js"
import { FS } from '../../modules/fs/fs';



//@include './all-controlers/all-controlers.js'
import {
    HomeCtrl, 
    PublicationCtrl,
    LoadExternalFileCtrl
} from './all-controlers/all-controlers';

//@include './all-views/all-views.js'
import {
    HomeView,
    PublicationView,
    LoadExternalFileView
} from './all-views/all-views';

export class ControllerManager implements IControllerMenager {
    //private authService: AuthService = new AuthService();
    private dataService: IDataService;
    private readonly user: IUser;
    private readonly messageLogger: any;
    private readonly IconBox: any;
    private readonly PaginationEngine: PaginationEngine;

    constructor(){
        const apiConfig: any = FS.readJSON(File (GLOBAL_VARIABLES.app_config_path + '/api_config.cnf'));
        const dataServiceConf: IDataServiceConfiguration = {
            host: apiConfig.authenticationPermission.host,
            directory: apiConfig.authenticationPermission.directory,
            key: apiConfig.authenticationPermission.key
        }

        // http is a global module, declared to main.ts
        this.dataService = new DataService(http, dataServiceConf);
        this.user = new User();
        this.messageLogger  = new MessageLogger();
        this.IconBox  = new IconBox();
        this.PaginationEngine = new PaginationEngine();
    }

    Home(): void {
        let homeView: IController = new HomeCtrl(new HomeView, this.messageLogger, this.user, this.dataService,  this.IconBox);
        homeView.showView();
    }

    Publication(): void {
        let publicationView: IController = new PublicationCtrl(new PublicationView, this.messageLogger, this.user, this.dataService, this.PaginationEngine);
        publicationView.showView();
    }
    
    LoadExternalFile(): void {
        let loadExternalFileView: IController = new LoadExternalFileCtrl(new LoadExternalFileView, this.messageLogger, new OptionsPagination(), this.PaginationEngine);
        loadExternalFileView.showView();
    }
}