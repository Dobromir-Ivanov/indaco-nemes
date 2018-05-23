import { IElementPropertiesKey } from "../../../../interfaces/element/element-interfaces";

export class PropertiesNewPage implements IElementPropertiesKey {
    private page: Page;
    private properties: IExternalElementProperties;
    private rootDocument: Document = PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document;

    constructor (page : Page) {
        this.page = page;
    }

    isMatch(properties: IExternalElementProperties): boolean {
        let respons: boolean = false;
        if(properties.hasOwnProperty('newPage') && !!properties.newPage){
            respons = true;
            this.properties = properties;
        }
        return respons;
    }

    /**
     * applied
     * @returns Page
     * @description create new page and reset last item create (PAGINATION_ENGINE_GLOBAL_VARIABLES.lastItem)
     */
    createNewPageAndResetLastItem(): Page {

        // create new page
        let newPage: Page = this.createNewPage();

        // reset last item create (PAGINATION_ENGINE_GLOBAL_VARIABLES.lastItem)
        PAGINATION_ENGINE_GLOBAL_VARIABLES.lastItem = null;

        delete this.properties.newPage;

        return newPage;
    }

    private createNewPage(): Page {
        if(typeof this.properties.newPage == 'number'){
            let numberPagesForAdding: number = this.properties.newPage;
            this.rootDocument.documentPreferences.pagesPerDocument += numberPagesForAdding;
        }
        
        if(this.properties.newPage == 'L'){
            (this.page.side == PageSideOptions.RIGHT_HAND)? this.rootDocument.documentPreferences.pagesPerDocument += 1: this.rootDocument.documentPreferences.pagesPerDocument += 2;
        }

        if(this.properties.newPage == 'R'){
            (this.page.side == PageSideOptions.LEFT_HAND)? this.rootDocument.documentPreferences.pagesPerDocument += 1: this.rootDocument.documentPreferences.pagesPerDocument += 2;
        }

        return this.rootDocument.pages.lastItem();
    }
}
