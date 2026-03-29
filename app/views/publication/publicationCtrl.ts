//@include "../controller/controller.js"
import { Controller } from '../controller/controller';

import { Navigation } from './../../navigation/navigation';
//@include "../../config/ui-configuration.js"
import { UiConfiguration } from '../../config/ui-configuration';

//@include "../../vendor/pagination-engine/PaginationEngine.js"
import {PaginationEngine} from '../../vendor/pagination-engine/PaginationEngine';

import { IPaginationEngine } from '../../vendor/pagination-engine/interfaces/pagination-engine-interface';

import { Notifier } from '../../services/notifier';
import { IController } from '../../interfaces/controller/controller-interface';
import { ILayoutData } from '../../interfaces/layout-data/layout-data-interface';
import { IDataService } from '../../interfaces/data-service/data-service-interface';
import { IUser, IUserProject } from '../../interfaces/user/user-interface';
import { IPaginationSettings } from '../../interfaces/pagination-settings/pagination-settings-interface';
import { IMessageLogger } from '../common/message-logger/message-logger-interface';
import { IView } from '../../interfaces/view/view-interface';


export class PublicationCtrl extends Controller {

    private user: IUser;
    private dataService: IDataService;
    private engine: IPaginationEngine;

    private selectLayout: ILayoutData;
    private paginationSettings: IPaginationSettings;

    constructor (view: IView, messageLogger: IMessageLogger, user: IUser, dataService: IDataService, engine: IPaginationEngine){
        super(view, messageLogger);


        this.user = user;
        this.dataService = dataService;
        this.engine = engine;

        this.messageLogger.setWidth(837);
        Notifier.setMessageLogger(this.messageLogger);

        this.user.projects = dataService.getUserProjects();

        this.$scope = this.setScope();
    }

    setScope(): any{
        let $scope: any = {};

        /**
         * Set variables
         */
        $scope.title = UiConfiguration.Publication.title + '- Publication';
        $scope.banner = UiConfiguration.Publication.banner;

        $scope.messageLogger = this.messageLogger;

        /**
         * Set buttons events
         */

        $scope.exitBtn = ()=>{
            CloseWindow('PublicationView');
            Navigation.route.home_view();
        };

        $scope.loadLayoutBtn = () => {
            let treeview = q.get({id: 'treeview'});
            let selectProject: any = treeview.selection;

            if(selectProject != null){
                for (let index = 0; index < treeview.children.length; index++) {
                    const element = treeview.children[index];
                    if(element.properties.linked_file != null){
                        element.enabled = true;
                    }
                }
    
                selectProject.enabled = false;
                try {
                    this.selectLayout = this.dataService.getSelectLayout(selectProject.properties.id);
                } catch (error) {
                    Notifier.error(error);
                }
    
                // set visible on the options panel
                q.get({id: 'options_panel'}).visible = (!!this.selectLayout) ? true : false;
                q.get({id: 'pagination_btn_panel'}).visible = (!!this.selectLayout) ? true : false;
                
                Notifier.messageLogger.setTimeDuration(0);
                Notifier.messageLog(selectProject.properties.name + ' - ' +selectProject.properties.data);
            }
        };

        $scope.paginationBtn = ()=>{
            this.goToPaginationEngine(this.selectLayout, this.paginationSettings);
        };

        $scope.selectImagesFolderBtn = () => {
            let selectFolder: Folder = Folder.selectDialog(i18n.__("Select images folder"));

            if(selectFolder != null){
                q.get({id: 'select_images_folder_text'}).text = selectFolder.fsName;
                this.paginationSettings = {
                    imagesFolder: selectFolder.fsName
                }
            }
        };

        return $scope;
    }

    private goToPaginationEngine(selectLayout: ILayoutData, paginationSettings: IPaginationSettings): void {
        if (selectLayout != null) {
            CloseWindow('PublicationView');
            this.engine.pagination(selectLayout, paginationSettings).build();
        }else{
            Notifier.error('Layout is null');
            Notifier.addErrors('Layout is null');
        }
    };

    private addUserProjectsFromTreeview(): void {
        let treeview = q.get({id: 'treeview'});
        treeview.itemSize.height = 25;

        let projects: IUserProject[] = this.user.projects;

        // add all item from  tree view
        for(var i = 0; i < projects.length; i++){
            let project: IUserProject = projects[i];

            if(project.linked_file == null){
                project.name += ` (${i18n.__('empty')})`;
            }
            
            let node: any = treeview.add ('item', project.name);

            if(project.linked_file == null){
                node.enabled = false;
                node.image = File(GLOBAL_VARIABLES.app_assets__path + "/empty_file_indesign.idrc");
            }else{
                node.image = File(GLOBAL_VARIABLES.app_assets__path + "/indesign.idrc");
            }

            node.properties = {
                id: project.id,
                name: project.name,
                data: project.created_at,
                linked_file: project.linked_file
            }
        }
    }

    showView(): void {
        this.view.render(this.$scope);
        this.addUserProjectsFromTreeview();
    }
}