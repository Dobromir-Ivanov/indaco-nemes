
// Element
//@include '../abstract-classes/element.js'
import {Element} from '../abstract-classes/element';
import { Notifier } from '../../../../../../../../../services/notifier';
import { ITableProperties } from '../../../../interfaces/table/table-interfaces';
import { IElementProperties } from '../../../../interfaces/element-properties/element-properties-interface';
import { IPropertiesManeger } from '../../../../interfaces/properties-maneger/properties-maneger-interface';

export class TableElement extends Element {
    private table: Table;

    constructor(properties: any, page: Page, PropertiesManeger: any){
        super(properties, page, PropertiesManeger);
        this.createIndesignElement.call(this);
    }

    createIndesignElement(): void {
        //let self: this = this;
        let properties: ITableProperties & Object & LocationOptions = this.properties;
        let table: Table;
        let bodyTable: TextFrame;
        let doc: Document = PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document;

        // create body table
        try {

            
            let bodyTableProperties: TextFrame & any = {
                geometricBounds: properties.geometricBounds
            }
            bodyTable = this.page.textFrames.add(bodyTableProperties);
            if(this.page.parent.constructor.name != MasterSpread.name){
                bodyTable.textFramePreferences.autoSizingType =  AutoSizingTypeEnum.HEIGHT_ONLY;
            }

            if(properties.hasOwnProperty('textFramePreferences')){
                
                for(let preferences in  properties.textFramePreferences){
                    if(preferences == 'textColumnCount'){
                        bodyTable.textFramePreferences.textColumnCount = properties.textFramePreferences.textColumnCount;
                    }
                }
            }

        } catch (error) {
            Notifier.error(error);
            $.bp(true);
        }

        // create table
        try {
            table = bodyTable.tables.add(properties);
            /*let pageHeight: any = app.documentPreferences.pageHeight;
            let pageWidth: any = app.documentPreferences.pageWidth;
            bodyTable.geometricBounds = [0,0,pageHeight,pageWidth];*/
        } catch (error) {
            Notifier.error('Not posible creating table. \n' + JSON.stringify(properties) + '\n\n' + error + '\n\n' + $.fileName);
            //$.bp(true);
            return;
        }

        //bodyTable.textFramePreferences.textColumnCount = 5;

        /**
         * @description Imlement Behavioral Disign Patterns (Chain of Resp.)
         * 
         * Set Table properties
         * *************************
         * - columnsWidth
         * - rowsHeight
         * - styles
         * - images
         * - textLists
         * - greps
         */

        let tablePropertiesKeys: IElementProperties[] = [
            new this.PropertiesManeger.PropertiesColumnsWidth(table),
            new this.PropertiesManeger.PropertiesRowsHeight(table),
            new this.PropertiesManeger.PropertiesStyle(table),
            new this.PropertiesManeger.PropertiesImages(table, bodyTable, this.PropertiesManeger),
            new this.PropertiesManeger.PropertiesTextLists(table),
            new this.PropertiesManeger.PropertiesGreps(table)
        ]

        for (let i = 0; i < tablePropertiesKeys.length; i++) {
            const tableProperties: IElementProperties = tablePropertiesKeys[i];
            if(tableProperties.isMatch(properties)){
                tableProperties.applied();
            }
        }

        // merge cells
        this.mergeCells(table);

        //bodyTable.textFramePreferences.textColumnCount = 1;
        
        bodyTable.textFramePreferences.autoSizingType =  AutoSizingTypeEnum.OFF;

        this.applyPositionAndSaveLastElement(bodyTable, properties);

        /**
         * attach events
         * -------------
         * @description If exists properties events, using parant class method attachElementEvents()
         */
        if(properties.events != null){
            this.attachElementEvents(bodyTable, properties); 
        }

        // set origin size on the table

        bodyTable.fit(FitOptions.FRAME_TO_CONTENT);

        this.table = table;
    }

    /*getSource(): Table {
        return this.table;
    }*/


    private mergeCells(table: Table): void {
        const mergeTop: string = '~T';
        const mergeLeft: string = '~L';

        const tableRows: Rows =  table.rows;

        for (let i = 0; i < tableRows.length; i++) {
           
            for (let x = 0; x < table.rows[i].cells.length; x++) {
                const cell: Cell = table.rows[i].cells[x];

                if(cell.paragraphs.length>0){
                    if(cell.paragraphs[0].contents == mergeLeft){
                        cell.paragraphs[0].contents = "";
                        cell.merge(table.rows[i].cells[x-1]);
                        x--;
                    }
                }
            }
        }

        // columns
        const tableColumn: Columns =  table.columns;

        for (let i = 0; i < tableColumn.length; i++) {
           
            for (let x = 0; x < tableColumn[i].cells.length; x++) {
                const cell: Cell = table.columns[i].cells[x];
                if(cell.paragraphs.length>0) {
                    if(cell.paragraphs[0].contents == mergeTop){
                        cell.paragraphs[0].contents = "";
                        // TODO: Modification of data layer
                        try{
                            cell.merge(table.columns[i].cells[x-1]);
                            x--;
                        }
                        catch(error){}
                    }
                }
            }
        }
        
    }
}