import { ILayoutData } from '../../../interfaces/layout-data/layout-data-interface';
import { IPaginationSettings } from '../../../interfaces/pagination-settings/pagination-settings-interface';
import { IPaginationModule } from '../core/modules/pagination/interfaces/pagination-module/pagination-module-interface';



export interface IPaginationEngine {
    pagination(layou: ILayoutData, paginationSettings: IPaginationSettings): IPaginationModule;
}