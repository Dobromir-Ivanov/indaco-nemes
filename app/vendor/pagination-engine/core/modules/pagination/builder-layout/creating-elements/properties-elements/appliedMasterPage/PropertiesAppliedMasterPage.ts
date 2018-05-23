import { IElementProperties } from '../../../../interfaces/element-properties/element-properties-interface';

export class PropertiesAppliedMasterPage implements IElementProperties {
    private page: Page;
    private properties: IExternalElementProperties;
    private rootDocument: Document = PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document;

    constructor (page : Page) {
        this.page = page;
    }

    isMatch(properties: IExternalElementProperties): boolean {
        let respons: boolean = false;
        if(properties.hasOwnProperty('appliedMasterPage') && !!properties.appliedMasterPage){
            respons = true;
            this.properties = properties;
        }

        return respons;
    }

    applied(): void {
        try {
            let indacoMastersNamePrefix: string = this.rootDocument.masterSpreads.lastItem().namePrefix;
            let nameRequiredMastro: string = `${indacoMastersNamePrefix}-${this.properties.appliedMasterPage}`;
            let requiredMastro: MasterSpread = this.rootDocument.masterSpreads.itemByName(nameRequiredMastro);
            this.page.appliedMaster = requiredMastro;
        } catch (error) {
            $.bp(true);                    
            throw 'Not posible applied master page. \n' + JSON.stringify(this.properties) + '\n\n' + error + '\n\n' + $.fileName;
        }

        delete this.properties.appliedMasterPage;
    }
}