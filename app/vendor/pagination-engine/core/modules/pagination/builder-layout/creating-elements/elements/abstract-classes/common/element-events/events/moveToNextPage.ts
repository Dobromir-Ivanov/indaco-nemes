import { Notifier } from "../../../../../../../../../../../../services/notifier";

export class MoveToNextPage implements IElementEvent {
    private name = 'moveToNextPage';
    private root_document: Document = PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document;

    isMatch(nameEvent: string): boolean{
        return (this.name === nameEvent);
    }

    attach(element: TextFrame | any, properties: IPropertiesEventMoveToNextPage): void {
        let elementPosition: string[] | number[] = element.geometricBounds;
        let elementCordY: number | string = elementPosition[2];
        let pageHeight: number | string = this.root_document.documentPreferences.pageHeight;
        let pageWidth: number | string = this.root_document.documentPreferences.pageWidth;

        if(elementCordY > properties.limitY){
            let page: Page = this.root_document.pages.add();
            try {
                element.move(page);
                element.geometricBounds = [
                    element.geometricBounds[0] + properties.goToY,
                    element.geometricBounds[1] + properties.goToX,
                    element.geometricBounds[2] + properties.goToY,
                    element.geometricBounds[3] + properties.goToX
                ];               
            } catch (error) {
                Notifier.error(error);
            }
        }
        else if(element.overflows)
        {
            element.geometricBounds = [
                element.geometricBounds[0],
                element.geometricBounds[1],
                pageHeight,
                element.geometricBounds[3]
            ];   
            if(element.overflows){
                let page: Page = this.root_document.pages.add();
                try {
                    element.move(page);
                    element.geometricBounds = [
                        element.geometricBounds[0] + properties.goToY,
                        element.geometricBounds[1] + properties.goToX,
                        element.geometricBounds[2] + properties.goToY,
                        element.geometricBounds[3] + properties.goToX
                    ];               
                } catch (error) {
                    Notifier.error(error);
                }
            }
        }
    }
}