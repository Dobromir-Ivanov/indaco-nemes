

import { IController} from '../../interfaces/controller/controller-interface';
import { IOptionsPagination, IOptionsPaginationValues } from '../common/options-pagination/options-pagination-interface';
import { IMessageLogger } from '../common/message-logger/message-logger-interface';
//@include "../../config/ui-configuration.js"
import { UiConfiguration } from '../../config/ui-configuration';
import { Notifier } from '../../services/notifier';
//@include "../controller/controller.js"
import { Controller } from '../controller/controller';

import { Navigation } from '../../navigation/navigation';
import { FS } from '../../modules/fs/fs';
import { ILayoutData } from '../../interfaces/layout-data/layout-data-interface';
import { IPaginationSettings } from '../../interfaces/pagination-settings/pagination-settings-interface';
import { IView } from '../../interfaces/view/view-interface';
import { IPaginationEngine } from '../../vendor/pagination-engine/interfaces/pagination-engine-interface';


export class LoadExternalFileCtrl extends Controller {

    private option: IOptionsPagination;
    private engine: IPaginationEngine;    
    
    private selectExternalFile: File = null;
    private selectDigitalAssetDirectory: Folder & any =  null;
    private pagintationSettings: IPaginationSettings;

    constructor (view: IView, messageLogger: IMessageLogger, option: IOptionsPagination, engine: IPaginationEngine){
        super(view, messageLogger);

        this.option = option;
        this.engine = engine;

        this.messageLogger.setWidth(290);
        Notifier.setMessageLogger(this.messageLogger);

        this.$scope = this.setScope();
    }

    setScope(): any{
        let $scope: any = {};

        /**
         * Set variables
         */

        $scope.title = UiConfiguration.Home.title + ' - Load External File';
        $scope.banner = UiConfiguration.Home.banner;
        $scope.messageLogger =  this.messageLogger;

        /**
         * Set buttons events
         */

        $scope.selectExternalLayoutBtn = (): void => {
            var selectFile: File = File.openDialog('Select external layout') || null;
            if(selectFile){
                q.get({id: 'select_external_layout'}).text = selectFile.name;
            }

            this.selectExternalFile = selectFile;
        };
        

        $scope.selectImagesFolderBtn = (): void => {
            var selectFolder: Folder = Folder.selectDialog('Select Images Folder') || null;
            if(selectFolder){
                q.get({id: 'select_images_folder'}).text = selectFolder.name;
            }
            
            this.pagintationSettings = {
                imagesFolder: selectFolder.fullName
            };
        }

        $scope.paginationBtn = () : void => {
            this.goToPaginationEngine();
        }

        $scope.exitBtn = ()=>{
            this.exit();
        };

        return $scope;
    }

    private goToPaginationEngine(): void {

        try {
            this.validationExistsSelectFile();

            let layout: ILayoutData = this.getSelectLayoutData();

            CloseWindow('LoadExternalFileView');
            this.engine.pagination(layout, this.pagintationSettings).build();

        } catch (error) {
            Notifier.messageLog(error);
        }
    }

    private getSelectLayoutData(): ILayoutData {
        return FS.readJSON(this.selectExternalFile);
    }

    // validation : select digital asset directory
    private validationSelectDigitalAssetDirectory(withoutDigitalAssetBtn: boolean): void {
        if(!this.selectDigitalAssetDirectory && !withoutDigitalAssetBtn){
            throw 'Select, digital asset directory!';
        }
    }

    // validation : exists select file
    private validationExistsSelectFile(): void {
        if(!this.selectExternalFile){
            throw 'Select layout file!';
        }
    }

    private exit(){
        CloseWindow('LoadExternalFileView');

        Navigation.route.home_view();
    }

    showView(): void {
        this.view.render(this.$scope);
    }
}