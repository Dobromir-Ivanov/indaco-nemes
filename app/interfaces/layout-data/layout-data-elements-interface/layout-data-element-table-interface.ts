import { ILayoutDataElementImage } from "./layout-data-element-image-interface";

// Layout Content Element - Table 
interface ILayoutDataElementTableTextList {
    type     : string;
    textColor: string;
    indexCels: number;
}

 interface ILayoutDataElementTableGreps {
    grep_phrase     : string;
    start_selection : number;
    end_selection   : number;
    indexCels       : number;
    style: {
        fillColor: any;
    };
}

interface ILayoutDataElementTableStyle {
    name:  string;
    cells: number[];
}

interface ITableCellOptions {
    fit: number[];
    size: {
            width: number;
            height: number;
        }
}

 interface ILayoutDataElementTableCellImage extends ILayoutDataElementImage {
    cellIndex: number;
    options: ITableCellOptions;
}

export interface ILayoutDataElementTable extends ILayoutDataElement {
    styles:       ILayoutDataElementTableStyle[];
    images:       ILayoutDataElementTableCellImage[];
    greps:        ILayoutDataElementTableGreps[];
    textLists:    ILayoutDataElementTableTextList[];
    columnCount:  number;
    bodyRowCount: number;
    contents:     (number | string) [];
    rowsHeight:   number [];
    columnsWidth: number [];
}