import { Notifier } from "../../../../../../../../../services/notifier";
import { IElementProperties } from "../../../../interfaces/element-properties/element-properties-interface";

export class PropertiesParagraphs implements IElementProperties {
    private textFream: TextFrame;
    private properties: IExternalTextFrame;
    private readonly numberPageKey: string = '#PageNumber';

    /**
    * Properties paragraphs
    * @name PropertiesParagraphs
    * @param textFream: TextFrame
    * @method isMatch(properties: ITableProperties): boolean
    * @method applied(): void
    */
    constructor(textFream: TextFrame){
        this.textFream = textFream;
    }

    /**
     * @param properties ITableProperties
     */
    isMatch(properties: IExternalTextFrame): boolean {
        let respons: boolean = false;
        if(properties.hasOwnProperty('paragraphs') && properties.paragraphs.length > 0){
            respons = true;
            this.properties = properties;
        }
        return respons;
    }

    applied(): void {
        let arrOfParagraphs: IExternalParagraphs[] = this.properties.paragraphs;

        for (let i = 0; i < arrOfParagraphs.length; i++) {
            const paragraphProperties: IExternalParagraphs = arrOfParagraphs[i];

            try {
                this.addParagraph(this.textFream, paragraphProperties);
                // apply paragraph style 
                this.textFream.paragraphs.item(i).applyParagraphStyle(PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document.paragraphStyles.itemByName(paragraphProperties.appliedParagraphStyle));
                
                if(this.textFream.overflows){
                    this.textFream.textFramePreferences.autoSizingType =  AutoSizingTypeEnum.HEIGHT_ONLY;
                    //textFrame.fit( FitOptions.PROPORTIONALLY);
                }
            } catch (error) {
                Notifier.error(`Error from TextFrames.paragraphs[${i}] \n\n` + error);
            }
        }

        this.textFream.textFramePreferences.autoSizingType =  AutoSizingTypeEnum.OFF;
    }

    private addParagraph(textFrame: TextFrame, paragraphProperties: any): void {

        try {
            if(paragraphProperties.contents == this.numberPageKey){
                textFrame.contents = SpecialCharacters.AUTO_PAGE_NUMBER;
                textFrame.fit( FitOptions.PROPORTIONALLY);
            }else{
                textFrame.contents += textFrame.paragraphs.length == 0 ? paragraphProperties.contents : "\r" + paragraphProperties.contents;
            }
        } catch (error) {
            throw 'Imposible create.\n\n' +  + error + '\n\n' + $.fileName;
        }

        /**
         * Set Paragraph properties
         * *************************
         * - upperCase
         */

         let fontFormatting: string = paragraphProperties.fontFormatting;

        if(paragraphProperties.hasOwnProperty('fontFormatting') && fontFormatting != null){
            if(fontFormatting == 'upperCase'){
                let paragraph: Paragraph =  textFrame.paragraphs.firstItem();
                paragraph.changecase(ChangecaseMode.UPPERCASE);
            }
        }
    }
}