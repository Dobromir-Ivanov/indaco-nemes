import { IElementProperties } from '../../../../interfaces/element-properties/element-properties-interface';
import { ITableProperties } from '../../../../interfaces/table/table-interfaces';
import { Notifier } from '../../../../../../../../../services/notifier';


/**
 * Properties Style
 * @name PropertiesStyle
 * @class PropertiesStyle
 * @constructor
 * @argument table: Table
 */

export class PropertiesStyle implements IElementProperties {
    private table: Table;
    private properties: ITableProperties;

    /**
    * Properties Style
    * @name PStyle
    * @param table Table
    * @method isMatch(properties: ITableProperties): boolean
    * @method applied(): void
    */
    constructor(table: Table){
        this.table = table;
    }

    /**
     * @param properties ITableProperties
     */
    isMatch(properties: ITableProperties): boolean {
        let respons: boolean = false;
        if(properties.hasOwnProperty('styles') && !!properties.styles){
            respons = true;
            this.properties = properties;
        }
        return respons;
    }

    applied(): void {
        let arrStyles: {name: string, cells: number[]} [] = this.properties.styles;
        for (let i = 0; i < arrStyles.length; i++) {
            const style: {name: string, cells: number[]}  = arrStyles[i];
            const docCellStyle: CellStyle = PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document.cellStyles.itemByName(style.name);

            if(docCellStyle.isValid){
                for (let indexCell = 0; indexCell < style.cells.length; indexCell++) {
                    const id: number = style.cells[indexCell];
                    this.table.cells.itemByID(id).appliedCellStyle = docCellStyle.name;
                }
            }else{
                Notifier.error('CellStyle: ' + style.name + ' is not valid.');
                $.bp(true);
            }
        }
    }
}
