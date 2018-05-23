//@include "../../enums/types-style/types-style-enum.js"
import { ETypeStyle } from '../../enums/types-style/types-style-enum';

import { Notifier } from '../../../../../../../services/notifier';

export class Style {
    private properties: any;
    private type: string;
    private rootDocument: Document;

    constructor(properties: any, rootDocument: Document, typeStyle: string){
        this.type = typeStyle;

        if(!!rootDocument) {
            this.rootDocument = rootDocument;
        } else { 
            Notifier.error('rootDocument is undefined' + '\n' + $.fileName);
            return;
        }

        // Sett. properties on tha all type styles
        (!!properties.fillColor) ?
            properties.fillColor =  PAGINATION_ENGINE_GLOBAL_FUNCTIONS.createColor(properties.fillColor, this.rootDocument, $.fileName):
            delete properties.fillColor;

        // Type Paragraph Styles


        // Type Cell Style
        
        this.properties = properties;
        this.createStyle.call(this);
    }

    private createStyle(){

        if(this.type == ETypeStyle.paragraphs){
            try {
                this.createParagraphStyle(this.properties);
            } catch (error) {
                Notifier.error('ERROR: paragraphStyles\n' + error + '\n' + $.fileName);
                return;
            }
        }

        if(this.type == ETypeStyle.cells){
            try {
                this.createCellStyle(this.properties);
            } catch (error) {
                Notifier.error('ERROR: cellStyles\n' + error + '\n' + $.fileName);
                return;
            }
        }

    }

    private createParagraphStyle(properties: any) {

        // set justification
        switch(properties.justification){ 
            case "left": 
                properties.justification = Justification.LEFT_ALIGN;
                break;
            case "right": 
                properties.justification = Justification.RIGHT_ALIGN;
                break;
            case "center":
                properties.justification = Justification.CENTER_ALIGN;
                break;
            case "justifiedleft":
                properties.justification = Justification.LEFT_JUSTIFIED;
                break;

            default:
                properties.justification = Justification.LEFT_ALIGN;
                break;
        }

        let paragraphStyle: ParagraphStyle = this.rootDocument.paragraphStyles.add(properties);

        if(!paragraphStyle.isValid){
            $.bp();  
        } 
    }

    private createCellStyle(properties: any) {

        // border color; bottomEdgeStrokeColor / topEdgeStrokeColor / leftEdgeStrokeColor / rightEdgeStrokeColor
        (!!properties.bottomEdgeStrokeColor)?
            properties.bottomEdgeStrokeColor = PAGINATION_ENGINE_GLOBAL_FUNCTIONS.createColor(properties.bottomEdgeStrokeColor, this.rootDocument, $.fileName):
            delete properties.bottomEdgeStrokeColor;

        (!!properties.topEdgeStrokeColor)?
            properties.topEdgeStrokeColor = PAGINATION_ENGINE_GLOBAL_FUNCTIONS.createColor(properties.topEdgeStrokeColor, this.rootDocument, $.fileName):
            delete properties.topEdgeStrokeColor;

        (!!properties.leftEdgeStrokeColor)?
            properties.leftEdgeStrokeColor = PAGINATION_ENGINE_GLOBAL_FUNCTIONS.createColor(properties.leftEdgeStrokeColor, this.rootDocument, $.fileName):
            delete properties.leftEdgeStrokeColor;

        (!!properties.rightEdgeStrokeColor)?
            properties.rightEdgeStrokeColor = PAGINATION_ENGINE_GLOBAL_FUNCTIONS.createColor(properties.rightEdgeStrokeColor, this.rootDocument, $.fileName):
            delete properties.rightEdgeStrokeColor;

        
        switch (properties.verticalJustification) {
            case "middle":
                properties.verticalJustification = VerticalJustification.CENTER_ALIGN;
                break;
            case "top":
                properties.verticalJustification = VerticalJustification.TOP_ALIGN;
                break;
            case "bottum":
                properties.verticalJustification = VerticalJustification.BOTTOM_ALIGN;
                break;
            default:
                properties.verticalJustification = VerticalJustification.BOTTOM_ALIGN;
                break;
        }

        let cellStyle: CellStyle = this.rootDocument.cellStyles.add(properties);
        if(!cellStyle.isValid){
            $.bp();  
        }
    }
}