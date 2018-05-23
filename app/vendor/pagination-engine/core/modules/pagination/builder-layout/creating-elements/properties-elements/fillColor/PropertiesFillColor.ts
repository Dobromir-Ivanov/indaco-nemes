import { IElementProperties } from '../../../../interfaces/element-properties/element-properties-interface';

export class PropertiesFillColor implements IElementProperties {
    private properties: IExternalElementProperties;
    private rootDocument: Document = PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document;



    isMatch(properties: IExternalElementProperties): boolean {
        let respons: boolean = false;
        if(properties.hasOwnProperty('fillColor') && !!properties.fillColor){
            respons = true;
            this.properties = properties;
        }else{
            delete properties.fillColor;
        }

        return respons;
    }

    applied(): void {
        /*if(PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document != undefined){
            let color: Color = PAGINATION_ENGINE_GLOBAL_FUNCTIONS.createColor(properties.fillColor,rootDocument, $.fileName);
            properties.fillColor = color;
        }*/

        let color: Color = PAGINATION_ENGINE_GLOBAL_FUNCTIONS.createColor(this.properties.fillColor, this.rootDocument, $.fileName);
        this.properties.fillColor = color;
    }
}
