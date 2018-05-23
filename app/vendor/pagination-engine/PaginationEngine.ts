// interface
import { IPaginationEngine} from './interfaces/pagination-engine.interface';

// PaginationModule
//@include "./core/modules/pagination/PaginationModule.js"
import {PaginationModule} from './core/modules/pagination/PaginationModule';
import { ILayoutData } from '../../interfaces/layout-data/layout-data-interface';
import { IPaginationSettings } from '../../interfaces/pagination-settings/pagination-settings-interface';


// PAGINATION_ENGINE_GLOBAL_VARIABLES
//@include "./global/variables.js"

// PAGINATION_ENGINE_GLOBAL_FUNCTIONS
//@include "./global/functions.js"

export class PaginationEngine implements IPaginationEngine {

    pagination(layou: ILayoutData, paginationSettings: IPaginationSettings): PaginationModule {
        return new PaginationModule(layou, paginationSettings);
    }
}