import { IElementProperties } from "../element-properties/element-properties-interface";

export interface IPropertiesManeger {
    // any elament properties
    PropertiesNewPage(page: Page): void;
    PropertiesLink(page: Page): void;
    PropertiesFillColor(): void;
    PropertiesBordersTypes(): void;
    PropertiesAppliedMasterPage(page: Page): void;

    // table properties
    PropertiesColumnsWidth(table: Table): void;
    PropertiesRowsHeight(table: Table): void;
    PropertiesStyle(table: Table): void;
    PropertiesImages(table: Table, bodyTable: TextFrame): void;
    PropertiesTextLists(table: Table): void;
    PropertiesGreps(table: Table): void;

    // textFream properties
    PropertiesParagraphs(textFrame: TextFrame): void;
}
