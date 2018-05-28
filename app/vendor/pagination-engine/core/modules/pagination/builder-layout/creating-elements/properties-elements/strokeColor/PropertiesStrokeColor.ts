import { IElementProperties } from '../../../../interfaces/element-properties/element-properties-interface';

export class PropertiesStrokeColor implements IElementProperties {
    private properties: any;
    private rootDocument: Document = PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document;

    isMatch(properties: any): boolean {
        let respons: boolean = false;
        if(properties.hasOwnProperty('strokeColor') && !!properties.strokeColor){
            respons = true;
            this.properties = properties;
        }else{
            delete properties.strokeColor;
        }

        return respons;
    }

    applied(): void {
        let color: Color = PAGINATION_ENGINE_GLOBAL_FUNCTIONS.createColor(this.properties.strokeColor, this.rootDocument, $.fileName);
        this.properties.strokeColor = color;
    }
}

