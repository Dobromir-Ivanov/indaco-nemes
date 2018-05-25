// Include dependents
//^^^^^^^^^^^^^^^^^^^^
//@include "../../../view/progress-pagination/progress-pagination.js"
import {ProgressPagination} from "../../../view/progress-pagination/progress-pagination.js";

//@include "./style/style.js"
import { Style } from './style/style';

//@include "./master-spread/master.js"
import { Master } from './master-spread/master';

//@include "./creating-elements/BuilderElements.js"
import { BuilderElements } from './creating-elements/BuilderElements';
import { Notifier } from '../../../../../../services/notifier';
//@include "../enums/types-style/types-style-enum.js"
import { ETypeStyle } from '../enums/types-style/types-style-enum';
import { ILayoutData } from '../../../../../../interfaces/layout-data/layout-data-interface';
import { ILayoutDataElementTable } from '../../../../../../interfaces/layout-data/layout-data-elements-interface/layout-data-element-table-interface';
import { ILayoutDataElementRectngle } from '../../../../../../interfaces/layout-data/layout-data-elements-interface/layout-data-element-rectangle-interface';
import { ILayoutDataElementTextFrame } from '../../../../../../interfaces/layout-data/layout-data-elements-interface/layout-data-element-textfreme-interface';


export class BuilderLayout {
    private layout: ILayoutData;
    private rootDocument: Document;
    private pathWorkDocument: string;
    private progressPagination: ProgressPagination = new ProgressPagination();

    constructor (layout: ILayoutData, rootDocument: Document){
        this.layout = layout;
        this.rootDocument = rootDocument;

        // create styles
        this.createStyles(this.layout.styles);

        // create mastro pages
        this.createMasterPages(this.layout.masters);

        // create layout content
        this.createLayoutContent(this.layout.content);

        app.open(this.rootDocument.fullName, true);
    }

    private createStyles(styles: any/*IPaginationStyles*/): void {
        let self: this = this;
        let createStyles: (styles: any[], typeStyle: string) => void  = (styles: any[], typeStyle: string): void => {
            self.progressPagination.show();
            for (let i = 0; i < styles.length; i++) {
                const properties =  styles[i];
                const style: Style = new Style(properties, self.rootDocument, typeStyle);
                self.progressPagination.print(`Create styles ${typeStyle} -> ${i + 1}/${styles.length}`);
            }
        }

        if(styles.constructor.name == 'Array') Notifier.error('Error from ');
        
        // Get Paragraph styles
        if(styles.hasOwnProperty(ETypeStyle.paragraphs)){
            let paragraphStyles: any [] = styles.paragraphs;
            createStyles(paragraphStyles, ETypeStyle.paragraphs);
        }

        // Get Cell styles
        if(styles.hasOwnProperty(ETypeStyle.cells)){
            let cellStyles: any [] = styles.cells;
            createStyles(cellStyles, ETypeStyle.cells);
        }
    }

    private createMasterPages(masters: any []): void {

        if(masters != undefined){
            let self: this = this;

            self.progressPagination.show();
    
            for (let i = 0; i < masters.length; i++) {
                const properties =  masters[i];
                const master: Master = new Master(properties, self.rootDocument, self.progressPagination);
                self.progressPagination.print(`Create MasterSpreads -> ${i + 1}/${masters.length}`);
            }
        }
    }

    private createLayoutContent(content: [ILayoutDataElementTable & ILayoutDataElementRectngle & ILayoutDataElementTextFrame]): void {
        let self: this = this;
        self.progressPagination.show();
        GLOBAL_FUNCTIONS.speedTest(()=>{
            new BuilderElements(content, this.rootDocument.pages.firstItem(), self.progressPagination);
        });
    }
}