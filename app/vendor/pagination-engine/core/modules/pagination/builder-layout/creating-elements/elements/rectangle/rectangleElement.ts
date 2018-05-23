import { Element } from '../abstract-classes/element';
import { Notifier } from '../../../../../../../../../services/notifier';
import { IPropertiesManeger } from '../../../../interfaces/properties-maneger/properties-maneger-interface';
// Element
//@include '../abstract-classes/element.js'
{Element}

export class RectangleElement extends Element {
    private parent: Page | InsertionPoint;
    private rectangle: Rectangle;
    private EMPTY_IMAGE_COLOR: string = '15,100,100,0';


    constructor(properties: any, page: Page, insertionPoint: InsertionPoint,  PropertiesManeger: any){
        super(properties, page, PropertiesManeger);

        (!!page)? this.parent = page : this.parent = insertionPoint;

        this.createIndesignElement.call(this);
    }

    /**
     * @description Return Indesign object(TextFrame)
     */
    /*public getSource (): Rectangle {
        return this.rectangle;
    }*/

    public createIndesignElement(): void {
        let properties: any = this.properties;

        /*let rectangleProperties: Rectangle | any = {
            geometricBounds: properties.geometricBounds
            //strokeWeightValue : properties.strokeWeight || 0
        }*/

        try {
            this.rectangle =  this.parent.rectangles.add(properties); //this.parent.rectangles.add(rectangleProperties)
        } catch (error) {
            $.bp(true);
            Notifier.error('Imposible create.\n\n' + error + '\n\n' + $.fileName);
        }

        // insert images
        if(properties.hasOwnProperty('image')){
            this.createImage(this.rectangle);
        }

        // move element
        if(!!this.page){
            this.applyPositionAndSaveLastElement(this.rectangle);
        }

    }

    private createImage(rectangle: Rectangle): void {
        let digitalAssetDirectory: string = PAGINATION_ENGINE_GLOBAL_VARIABLES.digitalAssetDirectory;
        let image: Image | File;
        let properties = this.properties;
        
        try {
            image = File(digitalAssetDirectory + `/${properties.image.filePath}`);
            rectangle.place(image);
        } catch (error) {
            rectangle.fillColor = PAGINATION_ENGINE_GLOBAL_FUNCTIONS.createColor(this.EMPTY_IMAGE_COLOR, this.rootDocument, $.fileName);
            $.writeln(error);
            //Notifier.error(error + '\n' + $.fileName);
        }

        // fit to image container
        let fitOptions: number[] = properties.image.options.fit;
        if( fitOptions.length > 0){
            for (let f = 0; f< fitOptions.length; f++) {
                let imageFit: FitOptions = fitOptions[f];
                rectangle.fit(imageFit);
            }
        }
    }
}