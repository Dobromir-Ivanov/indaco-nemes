import { ITableProperties } from "../../../../interfaces/table/table-interfaces";
import { Notifier } from "../../../../../../../../../services/notifier";
import { IElementProperties } from "../../../../interfaces/element-properties/element-properties-interface";


export class PropertiesColumnsWidth implements IElementProperties {
    private table: Table;
    private properties: ITableProperties;

    constructor(table: Table){
        this.table = table;
    }

    isMatch(properties: ITableProperties): boolean {
        let respons: boolean = false;
        if(properties.hasOwnProperty('columnsWidth') && !!properties.columnsWidth){
            respons = true;
            this.properties = properties;
        }
        return respons;
    }

    applied(): void {

        let arrOfValues: number [] = this.properties.columnsWidth;
        let columnCount: number = arrOfValues.length;
        let DEFAULT_WIDTH: number = arrOfValues[0] || 10;

        // validation data
        if(columnCount != this.properties.columnCount){
            Notifier.error('Data Table, properties error;\n' + `columnsWidth is: ${arrOfValues.length}\n` + `columnCount is: ${this.properties.columnCount}\n`);
            $.bp(true);

            /**
             * @description In the event of an error, take the number of columns in the table created. It may not work as expected
             * @description (IT) In caso di errore, prende il numero delle colonne della tabella creata. È possibile che non funziona in modo previsto
             */

            columnCount = this.table.columnCount;
        }

        for (let i = 0; i < columnCount; i++) {
            const widthValue: number = arrOfValues[i];
            this.table.columns[i].width = widthValue || DEFAULT_WIDTH;
        }
    }
}
