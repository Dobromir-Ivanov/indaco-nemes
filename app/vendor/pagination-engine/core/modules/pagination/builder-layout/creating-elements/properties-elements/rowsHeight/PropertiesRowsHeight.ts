import { IElementProperties } from '../../../../interfaces/element-properties/element-properties-interface';
import { ITableProperties } from '../../../../interfaces/table/table-interfaces';
import { Notifier } from '../../../../../../../../../services/notifier';

export class PropertiesRowsHeight implements IElementProperties {
    private table: Table;
    private properties: ITableProperties;

    constructor(table: Table){
        this.table = table;
    }

    isMatch(properties: ITableProperties): boolean {
        let respons: boolean = false;
        if(properties.hasOwnProperty('rowsHeight') && !!properties.rowsHeight){
            respons = true;
            this.properties = properties;
        }
        return respons;
    }

    applied(): void {
        let arrOfValues: number [] = this.properties.rowsHeight;
        let rowsCount: number = arrOfValues.length;
        let DEFAULT_HEIGHT: number = arrOfValues[0] || 10;

        // validation data
        if(rowsCount != this.properties.bodyRowCount){
            Notifier.error('Data Table, properties error;\n' + `rowsHeight is: ${arrOfValues.length}\n` + `bodyRowCount is: ${this.properties.bodyRowCount}\n`);
            //$.bp(true);

            /**
             * @description In the event of an error, take the number of columns in the table created. It may not work as expected
             * @description (IT) In caso di errore, prende il numero delle colonne della tabella creata. È possibile che non funziona in modo previsto
             */

            rowsCount = this.table.bodyRowCount;
        }

        for (let i = 0; i < rowsCount; i++) {
            const heightValue: number = arrOfValues[i];
            this.table.rows[i].height = heightValue || DEFAULT_HEIGHT;
        }
    }
}
