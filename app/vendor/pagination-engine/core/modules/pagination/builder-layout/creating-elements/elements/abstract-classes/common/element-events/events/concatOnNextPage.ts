import { IPropertiesManeger } from './../../../../../../../interfaces/properties-maneger/properties-maneger-interface';
import { TextFrameElement } from "../../../../text-frame/textFrameElement";

export class ConcatOnNextPage implements IElementEvent {
    private name = 'concatOnNextPage';
    private root_document: Document = PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document;
    private PropertiesManeger: IPropertiesManeger;

    constructor(propertiesManeger: any){
        this.PropertiesManeger = propertiesManeger;
    }

    isMatch(nameEvent: string): boolean{
        return (this.name === nameEvent);
    }

    attach(element: any, properties: IPropertiesEventConcatOnNextPage): void {
        
        if(element.overflows)
            element.fit(FitOptions.FRAME_TO_CONTENT);

        let elementPosition: string[] | number[] = element.geometricBounds;
        let elementBottomSide: number | string = elementPosition[2];

        if(elementBottomSide > properties.limitY || element.overflows){

            /**
             * @var reSizeElement
             * @description This variable inserts element into the parent page
             * @description (IT) Questa variable fa entrare elemento nella pagina padre
             */

            // headerRows
            if(properties.hasOwnProperty("headerRows")){
                element.tables[0].rows[0].rowType = RowTypes.HEADER_ROW;
            }

            let reSizeElement: any = [
                element.geometricBounds[0],
                element.geometricBounds[1],
                properties.limitY,
                element.geometricBounds[3]
            ];

            element.geometricBounds = reSizeElement;

            if(element.overflows)
            {
                let concatElement: boolean = true;

                while(concatElement)
                {
                    // create new page
                    let newWorkingPage: Page = this.root_document.pages.add();

                    // create new textfream properties
                    let propertiesNewTextfream: TextFrame & any = {
                        geometricBounds: [
                            properties.goToY,
                            properties.goToX,
                            properties.goToY + 5,
                            element.geometricBounds[3]
                        ]
                    }

                    /**
                     * @description if new working pagethe side is LEFT_HAND subtract one page
                     */
                    if(newWorkingPage.side == PageSideOptions.LEFT_HAND) {
                        propertiesNewTextfream.geometricBounds[3] = Number(element.geometricBounds[3]) - Number(app.documentPreferences.pageWidth);
                    }
                    
                    // create new textfream
                    //let textFrame: any = newWorkingPage.textFrames.add(propertiesNewTextfream);
                    let textFrame: TextFrame & any = new TextFrameElement(propertiesNewTextfream, newWorkingPage, this.PropertiesManeger).getSource();
                    textFrame.textFramePreferences.textColumnCount = element.textFramePreferences.textColumnCount;
                    element.nextTextFrame = textFrame;

                    // set position on the new textFream
                    let positionLeftHand: number [] = [
                        properties.goToX,
                        properties.goToY
                    ];

                    let pageWidth: any = app.documentPreferences.pageWidth;
                    let positionRightHand: number [] = [
                        properties.goToX + pageWidth,
                        properties.goToY 
                    ];

                    if(newWorkingPage.side == PageSideOptions.LEFT_HAND){
                        textFrame.move(positionLeftHand);
                    }else{
                        textFrame.move(positionRightHand);
                    }

                    textFrame.fit(FitOptions.FRAME_TO_CONTENT);

                    let elementPosition: string[] | number[] = textFrame.geometricBounds;
                    let elementBottomSide: number | string = elementPosition[2];

                    if(elementBottomSide > properties.limitY){
                        let reSizeElement: any = [
                            textFrame.geometricBounds[0],
                            textFrame.geometricBounds[1],
                            properties.limitY,
                            textFrame.geometricBounds[3]
                        ];
            
                        textFrame.geometricBounds = reSizeElement;
                    }

                    if(!textFrame.overflows)
                        concatElement = false;
                    else
                    {
                        element = textFrame;

                        let reSizeElement: any = [
                            element.geometricBounds[0],
                            element.geometricBounds[1],
                            properties.limitY,
                            element.geometricBounds[3]
                        ];

                        element.geometricBounds = reSizeElement;
                    }
                }
            }
        }
    }
}