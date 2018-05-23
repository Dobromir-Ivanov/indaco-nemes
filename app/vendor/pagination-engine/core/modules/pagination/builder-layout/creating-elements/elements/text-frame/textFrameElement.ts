import { Element } from '../abstract-classes/element';
import { Notifier } from '../../../../../../../../../services/notifier';
import { IPropertiesManeger } from '../../../../interfaces/properties-maneger/properties-maneger-interface';
import { IElementProperties } from '../../../../interfaces/element-properties/element-properties-interface';
// Element
//@include '../abstract-classes/element.js'
{Element}

export class TextFrameElement extends Element {
    private textFrame: TextFrame;
    private readonly numberPageKey: string = '#PageNumber';

    constructor(properties: any, page: Page, PropertiesManeger: any){
        super(properties, page, PropertiesManeger);

        this.createIndesignElement.call(this);
    }

    createIndesignElement(): void {
        let textFrame: TextFrame;
        let properties: any = this.properties;

        try {
            textFrame = this.page.textFrames.add(properties);
        } catch (error) {
            Notifier.error('Not posible creating text fream. \n' + JSON.stringify(properties) + '\n\n' + error + '\n\n' + $.fileName);
        }

        //textFrame.textFramePreferences.autoSizingType =  AutoSizingTypeEnum.HEIGHT_ONLY;

        /**
         * Set TextFrames properties
         * *************************
         * - paragraphs
         * - rotationAngle;
         */

        let textFramesPropertiesKeys: IElementProperties[] = [
            new this.PropertiesManeger.PropertiesParagraphs(textFrame)
        ]

        for (let i = 0; i < textFramesPropertiesKeys.length; i++) {
            const textFramesProperties: IElementProperties = textFramesPropertiesKeys[i];
            if(textFramesProperties.isMatch(properties)){
                textFramesProperties.applied();
            }
        }

        // rotationAngle
        if(this.rotationAngle > 0 || this.rotationAngle < 0){
            textFrame.rotationAngle = 360 - this.rotationAngle;
        }

        // set. position
        this.applyPositionAndSaveLastElement(textFrame, properties);

        /**
         * attach events
         * -------------
         * @description If exists properties events, using parant class method attachElementEvents()
         */
        if(properties.events != null){
            this.attachElementEvents(textFrame, properties); 
        }
        
        this.textFrame = textFrame;
    }

    /**
     * @description Return Indesign object(TextFrame)
     */
    public getSource (): TextFrame {
        return this.textFrame;
    }
}