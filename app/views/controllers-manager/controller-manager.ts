import { IControllerMenager } from '../../interfaces/controllers-manager/controller-menager-interface';
import { IDataService } from '../../interfaces/data-service/data-service-interface';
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
    private dataService: IDataService = new DataService(FS.readJSON(File (GLOBAL_VARIABLES.app_config_path + '/api_config.cnf')));
    private readonly user: IUser = new User();
    private readonly messageLogger = new MessageLogger();
    private readonly IconBox = new IconBox();
    private readonly PaginationEngine: PaginationEngine = new PaginationEngine();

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