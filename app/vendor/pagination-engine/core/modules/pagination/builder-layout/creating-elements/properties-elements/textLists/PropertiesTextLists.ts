import { ITableProperties, ITableTextList } from "../../../../interfaces/table/table-interfaces";
import { IElementProperties } from "../../../../interfaces/element-properties/element-properties-interface";


export class PropertiesTextLists implements IElementProperties {
    private table: Table;
    private properties: ITableProperties;

    /**
    * Properties TextLists
    * @name TextLists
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
        if(properties.hasOwnProperty('textLists') && !!properties.textLists){
            respons = true;
            this.properties = properties;
        }
        return respons;
    }

    applied(): void {
        let doc: Document = PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document;
        let textLists: ITableTextList[] = this.properties.textLists;

        for (let i = 0; i < textLists.length; i++) {
            const textList: ITableTextList = textLists[i];

            let cell: Cell = this.table.cells.item(textList.indexCels);

            for (let indexParagraph = 0; indexParagraph < cell.paragraphs.length; indexParagraph++) {
                const paragraph: Paragraph = cell.paragraphs[indexParagraph];
                paragraph.contents = String.fromCharCode(0x2022) + '\t' + paragraph.contents;
                paragraph.leftIndent = 3.5;
                paragraph.firstLineIndent = -3.5;
                paragraph.characters[0].fillColor = PAGINATION_ENGINE_GLOBAL_FUNCTIONS.createColor(textList.textColor, doc, $.fileName);
            }
        }
    }
}