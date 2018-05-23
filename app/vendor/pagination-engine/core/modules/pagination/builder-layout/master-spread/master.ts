// CreatingElements
// "../creating-elements/CreatingElements.js"

// CreatingElements
import {BuilderElements} from '../creating-elements/BuilderElements';


import { Notifier } from '../../../../../../../services/notifier';
import { ProgressPagination } from '../../../../view/progress-pagination/progress-pagination';

export class Master {
    private type: string;
    private properties: any;
    private rootDocument: Document;
    private indacoMastersNamePrefix: string = 'I';
    private progressPagination: ProgressPagination;

    constructor(properties: any, rootDocument: Document, progressPagination: ProgressPagination){

        // Sett. root document
        if(!!rootDocument) {
            this.rootDocument = rootDocument;
        } else { 
            Notifier.error('rootDocument is undefined' + '\n' + $.fileName);
            return;
        }
        this.properties = properties;
        this.progressPagination = progressPagination;
        this.createMaster.call(this);
    }

    private createMaster(): void {
        let master: MasterSpread;
        //let pageLeft: Page;
        //let pageRight: Page;

        // Delite first Master Spreads
        //this.rootDocument.masterSpreads.firstItem().remove;

        // Add Master Spreads to root document
        try {
            let masterProperties: MasterSpread | any = {
                baseName: this.properties.baseName,
                namePrefix: this.indacoMastersNamePrefix
            }

            master = this.rootDocument.masterSpreads.add(2, masterProperties);
        } catch (error) {
            Notifier.error('MasterSpreads\n' + error + '\n' + $.fileName);
        }

        // Get the Pages of the current Master
        let pageLeft: Page =  master.pages.firstItem();
        //pageLeft.select();

        //pages.firstItem().select();
        let elementsForPageLeft: [any] = this.properties.L.content;
        if(elementsForPageLeft != undefined && pageLeft.isValid){
            new BuilderElements(elementsForPageLeft, pageLeft, this.progressPagination);
            //new CreatingElements(elementsForPageLeft, pageLeft); 
        }else{
            Notifier.error('Error from MasterSpreads.createMaster();\n' + 'Page left is not valid or elements for page left is undefined.\n' + $.fileName);
            $.bp(true);
        }

        let pageRight: Page = master.pages.nextItem(pageLeft);
        //pageRight.select();
        let elementsForPageRight: [any] = this.properties.R.content;
        if(elementsForPageRight != undefined && pageRight.isValid){
            new BuilderElements(elementsForPageRight, pageRight, this.progressPagination);
            //new CreatingElements(elementsForPageRight, pageRight); 
        }else{
            Notifier.error('Error from MasterSpreads.createMaster();\n' + 'Page right is not valid or elements for page right is undefined.\n' + $.fileName);
            $.bp(true);
        }
    }
}