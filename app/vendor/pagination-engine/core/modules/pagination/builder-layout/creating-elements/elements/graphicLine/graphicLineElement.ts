//@include '../abstract-classes/element.js'
import { Element } from '../abstract-classes/element';
import {Notifier} from '../../../../../../../../../services/notifier';

export class GraphicLineElement extends Element {

    private parent: Page | InsertionPoint;
    private graphicLines: GraphicLine;


    constructor(properties: any, page: Page, insertionPoint: InsertionPoint,  PropertiesManeger: any){
        super(properties, page, PropertiesManeger);

        (!!page)? this.parent = page : this.parent = insertionPoint;

        this.createIndesignElement.call(this);
    }

    createIndesignElement(){
        let properties: any = this.properties;

        try {
            this.graphicLines =  this.parent.graphicLines.add(properties);
        } catch (error) {
            $.bp(true);
            Notifier.error('Imposible create.\n\n' + error + '\n\n' + $.fileName);
        }

        // move element
        if(!!this.page){
            this.applyPositionAndSaveLastElement(this.graphicLines);
        }

    };
}