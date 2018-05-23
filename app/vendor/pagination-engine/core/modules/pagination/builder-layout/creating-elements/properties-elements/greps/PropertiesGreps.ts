import { IElementProperties } from '../../../../interfaces/element-properties/element-properties-interface';
import { ITableProperties, ITableGreps } from '../../../../interfaces/table/table-interfaces';


export class PropertiesGreps implements IElementProperties {
    private table: Table;
    private properties: ITableProperties;

    /**
    * Properties Greps
    * @name PGreps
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
        if(properties.hasOwnProperty('greps') && !!properties.greps){
            respons = true;
            this.properties = properties;
        }
        return respons;
    }

    applied(): void {
        let rootDocument: Document = PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document;
        let greps: ITableGreps[] = this.properties.greps;

        for (let i = 0; i < greps.length; i++) {
            let grep: ITableGreps = greps[i];

            // create style color
            if(grep.style.hasOwnProperty('fillColor') && !!grep.style.fillColor){;
                grep.style.fillColor = PAGINATION_ENGINE_GLOBAL_FUNCTIONS.createColor(grep.style.fillColor, rootDocument, $.fileName);
            }
            let selectCell: Cell = this.table.cells.item(grep.indexCels);

            var text = grep.grep_phrase;
            var leng = text.length-1;
            let arrCharacters: any = selectCell.characters.itemByRange(grep.start_selection, (grep.start_selection+leng));//.properties = grep.style;
            arrCharacters.properties = grep.style;

        }
    }
}
