//@include "./builder-layout/BuilderLayout.js"
import { BuilderLayout } from './builder-layout/BuilderLayout';
//@include "./services/setting-pagination-service/setting-pagination-service.js"
import { SettingPaginationService } from './services/setting-pagination-service/setting-pagination-service';

import { Notifier } from '../../../../../services/notifier';
import { ILayoutData } from '../../../../../interfaces/layout-data/layout-data-interface';
import { IPaginationSettings } from '../../../../../interfaces/pagination-settings/pagination-settings-interface';
import { IPaginationModule } from './interfaces/pagination-module/pagination-module-interface';


export class PaginationModule implements IPaginationModule {
    private directory: string;
    private layout: ILayoutData;
    private paginationSettings: IPaginationSettings;
    private rootDocument: Document;
    
    constructor(layout: ILayoutData, paginationSettings: IPaginationSettings){
        this.layout = layout;

        let settingPagination = new SettingPaginationService(paginationSettings);
        
        // sett. root document
        this.rootDocument = settingPagination.createNewDocument();

        if(!this.rootDocument.isValid || this.layout == undefined || this.layout == null){
            return
        }

        PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document = this.rootDocument;
        PAGINATION_ENGINE_GLOBAL_VARIABLES.layoutDocumentPreferences = this.layout.documentPreferences;
    }

    build(): void {
        new BuilderLayout(this.layout, this.rootDocument);
    }
}