import { IImageProperties } from "../element/element-interfaces";


export interface ITableTextList {
    type     : string;
    textColor: string;
    indexCels: number;
}

export interface ITableGreps {
    grep_phrase     : string;
    start_selection : number;
    end_selection   : number;
    indexCels       : number;
    style: {
        fillColor: any;
    };
}

interface ITableStyle {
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

export interface ITableCellImage extends IImageProperties {
    cellIndex: number;
    options: ITableCellOptions;
}

interface ITableTextFramePreferences {
    textColumnCount: number;
}

export interface ITableProperties extends IExternalElementProperties {
    styles:       ITableStyle[];
    images:       ITableCellImage[];
    greps:        ITableGreps[];
    textLists:    ITableTextList[];
    columnCount:  number;
    bodyRowCount: number;
    contents:     (number | string) [];
    rowsHeight:   number [];
    columnsWidth: number [];
    textFramePreferences: ITableTextFramePreferences;
}