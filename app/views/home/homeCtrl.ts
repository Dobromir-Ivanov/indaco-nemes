//@include "../controller/controller.js"
import { Controller } from '../controller/controller';

import { IController } from './../../interfaces/controller/controller-interface';
import { Navigation } from './../../navigation/navigation';
import { IDataService } from '../../interfaces/data-service/data-service-interface';

import { IMessageLogger } from '../common/message-logger/message-logger-interface';

import { IIconBox } from '../common/icon-box/icon-box-interface';

// Notifier
//@include "../../services/notifier.js"
import { Notifier } from '../../services/notifier';

//@include "../../config/ui-configuration.js"
import { UiConfiguration } from '../../config/ui-configuration';
import { IUser } from '../../interfaces/user/user-interface';
import { IView } from '../../interfaces/view/view-interface';


export class HomeCtrl extends Controller {
    
    static self: any;
    
    private user: IUser;
    private dataService: IDataService;
    private readonly iconBox: IIconBox;

    constructor(view: IView, messageLogger: IMessageLogger, user: IUser, dataService: IDataService,  iconBox: IIconBox) {
        super(view, messageLogger);

        this.user = user;
        this.user.isConnected = (this.user.isConnected === true)? true : false;
        this.dataService = dataService;
        this.iconBox = iconBox;
        this.$scope = this.setScope();

        this.messageLogger.setWidth(445);
        Notifier.setMessageLogger(this.messageLogger);

        HomeCtrl.self = this;
    }

    setScope(): any{
        let $scope: any = {};

        /**
         * Set variables
         */
        $scope.title =  UiConfiguration.Home.title;
        $scope.banner = UiConfiguration.Home.banner;
        $scope.messageLogger =  this.messageLogger;
        $scope.publicIcon = UiConfiguration.Home.navigation.publication;
        $scope.loadExternalFileIcon = UiConfiguration.Home.navigation.loadExternalFile;
        $scope.iconBox = this.iconBox;

        /**
         * Set functions
         */

        $scope.paginationOptions = () => {
        }

        /**
         * Set buttons events
         */

        $scope.publicationBtn = ():void => {
            CloseWindow('HomeView');
            Navigation.route.publication_view();
        }

        $scope.loadExternalFileBtn = (): void => {
            CloseWindow('HomeView');
            Navigation.route.load_external_file_view();
        };

        $scope.connectBtn = (): void => {
            let connectValue: boolean;

            try {
                this.user.isConnected = this.dataService.connectToServer();
                Notifier.messageLog(i18n.__('Connection to server is open!'));
                connectValue = true;
            } catch (error) {
                connectValue = false;
                Notifier.messageLog(error);
            }

            this.enabledElements(connectValue);
        }

        return $scope;
    }

    private enabledButtons(value: boolean): void {
        let publicationBtn: any = q.get({id: 'publicationBtn'});
        publicationBtn.enabled = value;
    }

    private enabledConnectedIcons(value: boolean): void {
        this.iconBox.updateIcons(value);
    }

    private enabledElements(connectValue: boolean){

        this.enabledButtons(connectValue);
        this.enabledConnectedIcons(connectValue);
    }

    showView(): void {

        this.view.render(this.$scope);
        this.enabledElements(this.user.isConnected);
    }
}