import { IElementProperties } from '../../../../interfaces/element-properties/element-properties-interface';
import { ITableProperties, ITableCellImage } from '../../../../interfaces/table/table-interfaces';
import { IRectngleProperties } from '../../../../interfaces/rectangle/rectangle-interfaces';
//@include '../../elements/rectangle/rectangleElement.js'
import { RectangleElement } from '../../elements/rectangle/rectangleElement';
import { IPropertiesManeger } from '../../../../interfaces/properties-maneger/properties-maneger-interface';


export class PropertiesImages implements IElementProperties {
    private table: Table;
    private container: TextFrame;
    private properties: ITableProperties;
    private PropertiesManeger: IPropertiesManeger;

    /**
    * Properties Images
    * @name PImages
    * @param table Table
    * @method isMatch(properties: ITableProperties): boolean
    * @method applied(): void
    */
    constructor(table: Table,container: TextFrame, propertiesManeger: IPropertiesManeger){
        this.table = table;
        this.container = container;
        this.PropertiesManeger = propertiesManeger;
    }

    /**
     * @param properties ITableProperties
     */
    isMatch(properties: ITableProperties): boolean {
        let respons: boolean = false;
        if(properties.hasOwnProperty('images') && properties.images.length > 0){
            respons = true;
            this.properties = properties;
        }
        return respons;
    }

    applied(): void {
        let arrImages: ITableCellImage [] = this.properties.images;
        let pageHeight: any = app.documentPreferences.pageHeight;
        let pageWidth: any = app.documentPreferences.pageWidth;

        this.container.textFramePreferences.autoSizingType =  AutoSizingTypeEnum.OFF;
        let initGeometricBounds: any = this.container.geometricBounds;
        this.container.geometricBounds = [0,0,pageHeight, pageWidth];

        for (let i = 0; i < arrImages.length; i++) {
            const imageObj: ITableCellImage = arrImages[i];
            const cell: Cell= this.table.cells.itemByID(imageObj.cellIndex);

            let rectangleProperties: IRectngleProperties = {
                geometricBounds: [0, 0, imageObj.options.size.height, imageObj.options.size.width],
                fillColor: null,
                image: {
                    filePath: imageObj.filePath,
                    options: {
                        fit: imageObj.options.fit
                    }
                }
            }

            if(this.container.overflows){
                this.container.textFramePreferences.textColumnCount = this.container.textFramePreferences.textColumnCount+1;
            }

            new RectangleElement(rectangleProperties, null, cell.insertionPoints[0], this.PropertiesManeger); 
        }

        this.container.geometricBounds = initGeometricBounds;
        this.container.textFramePreferences.textColumnCount = 1;
    }
}
