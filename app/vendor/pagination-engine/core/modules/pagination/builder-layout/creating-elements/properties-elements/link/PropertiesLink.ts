import { IElementProperties } from '../../../../interfaces/element-properties/element-properties-interface';

export class PropertiesLink implements IElementProperties {
    private page: Page;
    private properties: IExternalElementProperties;

    constructor (page : Page) {
        this.page = page;
    }

    isMatch(properties: IExternalElementProperties): boolean {
        let respons: boolean = false;
        if(properties.hasOwnProperty('link') && !!properties.link){
            respons = true;
            this.properties = properties;
        }
        return respons;
    }

    applied(): void {
        let newGeometricBounds: any;

        let pw: any = this.page.parent.parent.documentPreferences.pageWidth;
        let anyItems: PageItem[] = this.page.allPageItems;
        let lastItemCreate: PageItem = PAGINATION_ENGINE_GLOBAL_VARIABLES.lastItem;
       
        let widthObj : any = this.properties.geometricBounds[3]-this.properties.geometricBounds[1];
        let heightObj : any = this.properties.geometricBounds[2]-this.properties.geometricBounds[0];

        if(lastItemCreate != null){
            let linkGeometricBounds: any = lastItemCreate.geometricBounds;

            switch(this.properties.link.position){
                case "bottomLink":
                    if(this.page.side == PageSideOptions.LEFT_HAND){
                        newGeometricBounds = [
                            linkGeometricBounds[2] + this.properties.link.size,
                            this.properties.geometricBounds[1],
                            linkGeometricBounds[2] + this.properties.link.size + heightObj,
                            this.properties.geometricBounds[1] + widthObj,
                        ];
                    }
    
                    if(this.page.side == PageSideOptions.RIGHT_HAND){
                        newGeometricBounds = [
                            linkGeometricBounds[2] + this.properties.link.size,
                            this.properties.geometricBounds[1] + pw,
                            linkGeometricBounds[2] + this.properties.link.size + heightObj,
                            this.properties.geometricBounds[1] + widthObj + pw,
                        ];
                    }
                    break;
                case "leftLink":
                    if(linkGeometricBounds[3]>pw)
                    {
                        newGeometricBounds = [
                            linkGeometricBounds[0],
                            linkGeometricBounds[3]+this.properties.link.size - pw,
                            linkGeometricBounds[0] + heightObj,
                            linkGeometricBounds[3]+this.properties.link.size + widthObj - pw,
                        ];
                    }
                    else
                    {
                        newGeometricBounds = [
                            linkGeometricBounds[0],
                            linkGeometricBounds[3]+this.properties.link.size,
                            linkGeometricBounds[0] + heightObj,
                            linkGeometricBounds[3]+this.properties.link.size + widthObj,
                        ];
                    }
                    break;
                case "rightLink":
                   if (linkGeometricBounds[3] > pw) {
                       newGeometricBounds = [
                           linkGeometricBounds[0],
                           linkGeometricBounds[1] - this.properties.link.size - pw - widthObj,
                           linkGeometricBounds[0] + heightObj,
                           linkGeometricBounds[1] - this.properties.link.size - pw,
                       ];
                   }
                   else {
                       newGeometricBounds = [
                           linkGeometricBounds[0],
                           linkGeometricBounds[1] - this.properties.link.size - widthObj,
                           linkGeometricBounds[0] + heightObj,
                           linkGeometricBounds[1] - this.properties.link.size,
                       ];
                   }
                   break;
            }
    
            this.properties.geometricBounds = newGeometricBounds;
        }
        
        delete this.properties.link;
    }
}
