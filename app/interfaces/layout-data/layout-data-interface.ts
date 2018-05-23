import { ILayoutDataElementTextFrame } from './layout-data-elements-interface/layout-data-element-textfreme-interface';
import { ILayoutDataElementRectngle } from './layout-data-elements-interface/layout-data-element-rectangle-interface';
import { ILayoutDataElementTable } from './layout-data-elements-interface/layout-data-element-table-interface';
import { ILayoutDataMaster } from './layout-data-masters-interface/layout-data-masters-interface';
import { ILayoutDataStyles } from './layout-data-styles-interface/layout-data-styles-interface';


export interface ILayoutData {
    documentPreferences: object,
    styles:   ILayoutDataStyles;
    masters:  ILayoutDataMaster[];
    content:  [ILayoutDataElementTable & ILayoutDataElementRectngle & ILayoutDataElementTextFrame];
}