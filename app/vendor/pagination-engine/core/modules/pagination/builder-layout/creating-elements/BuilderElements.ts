//@include './elements/table/tableElement.js'
import {TableElement} from "./elements/table/tableElement"

//@include './elements/rectangle/rectangleElement.js'
import {RectangleElement} from "./elements/rectangle/rectangleElement"

//@include './elements/text-frame/textFrameElement.js'
import {TextFrameElement} from "./elements/text-frame/textFrameElement"

//@include './elements/graphicLine/graphicLineElement.js'
import { GraphicLineElement } from './elements/graphicLine/graphicLineElement';

//@include '../../enums/type-element/type-element-enum.js'
import { ETypeElement } from "../../enums/type-element/type-element-enum";

//@include './properties-elements/all-properties.js'
import * as PropertiesManeger from './properties-elements/all-properties'


// interface
import {ProgressPagination} from '../../../../view/progress-pagination/progress-pagination';        
import { ILayoutDataElementTable } from "../../../../../../../interfaces/layout-data/layout-data-elements-interface/layout-data-element-table-interface";
import { ILayoutDataElementRectngle } from "../../../../../../../interfaces/layout-data/layout-data-elements-interface/layout-data-element-rectangle-interface";
import { ILayoutDataElementTextFrame } from "../../../../../../../interfaces/layout-data/layout-data-elements-interface/layout-data-element-textfreme-interface";
import { Notifier } from "../../../../../../../services/notifier";


export class BuilderElements {
    //private content: any [];
    private workingPage: Page;
    private progressPagination: ProgressPagination;

    constructor(contentOfElements: [ILayoutDataElementTable & ILayoutDataElementRectngle & ILayoutDataElementTextFrame], page: Page, progressPagination?: ProgressPagination){
        let dataIsValid: boolean = this.validationContentData(contentOfElements);

        (page)? this.workingPage = page : Notifier.error('param: page is undefined \n' + $.fileName);

        (progressPagination)? this.progressPagination = progressPagination : Notifier.error('param: progressPagination is undefined \n' + $.fileName);

        if(dataIsValid){
            this.createByType.call(this, contentOfElements);
        }
    }

    private createByType(content:  [ILayoutDataElementTable & ILayoutDataElementRectngle & ILayoutDataElementTextFrame]):void {

        let caountElements: number = content.length;
        for (let i = 0; i < caountElements; i++) {
            const elementProperties: ILayoutDataElementTable & ILayoutDataElementRectngle & ILayoutDataElementTextFrame = content[i];
        
            if(elementProperties.hasOwnProperty('type')){
                switch (elementProperties.type) {
                    case ETypeElement.textFrame: 
                        new TextFrameElement(elementProperties, this.workingPage, PropertiesManeger);
                        break;
                
                    case ETypeElement.table: 
                        new TableElement(elementProperties, this.workingPage, PropertiesManeger);
                        break;

                    case ETypeElement.rectangle: 
                        new RectangleElement(elementProperties, this.workingPage, null, PropertiesManeger);
                        break;
                    case ETypeElement.graphicLines: 
                        new GraphicLineElement(elementProperties, this.workingPage, null, PropertiesManeger);
                        break;
                }
            }

            // set working page
            if(this.workingPage.parent.constructor.name !== MasterSpread.name){
                this.workingPage = PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document.pages.lastItem();
            }

            // select working page
            try {
                this.workingPage.select();
            } catch (error) {}

            this.progressPagination.print(`Create ${elementProperties.type} -> ${i + 1}/${caountElements}`);
        }
    }

    // validation content data
    private validationContentData(content: any[]): boolean {
        let isValid: boolean = true;

        if(content.constructor.name != 'Array'){
            Notifier.error('The data for CreatingElements.content is not from array!\n' + $.fileName);
            $.bp(true);
            return false;
        }

        return isValid;
    }
}
