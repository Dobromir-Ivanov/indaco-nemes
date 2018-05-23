import { ILayoutDataElementTable } from '../layout-data-elements-interface/layout-data-element-table-interface';
import { ILayoutDataElementRectngle } from '../layout-data-elements-interface/layout-data-element-rectangle-interface';
import { ILayoutDataElementTextFrame } from '../layout-data-elements-interface/layout-data-element-textfreme-interface';

// Layout Masters
interface ILayoutDataMasterSidePage {
    content: ILayoutDataElementTable & ILayoutDataElementRectngle & ILayoutDataElementTextFrame;
}

export interface ILayoutDataMaster {
    baseName: string;
    L: ILayoutDataMasterSidePage;
    R: ILayoutDataMasterSidePage;
}