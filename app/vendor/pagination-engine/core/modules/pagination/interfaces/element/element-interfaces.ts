import { ITableProperties } from "../table/table-interfaces";

export interface IElementPropertiesKey {
    isMatch(keys: ITableProperties | IExternalTextFrame, page?:Page): boolean;
}

/*export interface IElementPropertiesPatternsChainOfResp extends IElementPropertiesKey {
    applied(): void;
}*/

export interface IImageOptionsProperties {
    fit: number[];
}

export interface IImageProperties {
    filePath: string,
    options: IImageOptionsProperties
}

export interface IElementBorderProperties {
    topLeftCornerRadius: number;
    topRightCornerRadius: number;
    bottomRightCornerRadius: number;
    bottomLeftCornerRadius: number;
}


export interface IElement {
    page: Page;
    properties: any;
    rotationAngle: number;
    attachElementEvents(element: TextFrame, properties: IExternalElementProperties): void;
    applyPositionAndSaveLastElement(content: TextFrame | any, elementProperties?: any): void;
}