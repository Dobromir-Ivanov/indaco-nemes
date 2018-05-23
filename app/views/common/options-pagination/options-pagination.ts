//@include "./all-pagination-options.js"
import * as Options  from './all-pagination-options';
import { IOptionsPagination, IOptionsPaginationValues } from './options-pagination-interface';


export class OptionsPagination implements IOptionsPagination {

    private registerOptions: any = {};

    /**
     * Option: DOWNLOAD_DIGITAL_ASSET
     * @description Register options.
     */
    DOWNLOAD_DIGITAL_ASSET(): void {
        this.addOptionsAndSetValues(Options.DownloadDigitalAsset.name);
    }

    /**
     * Option: WITHOUT_DIGITAL_ASSET
     * @description Register options.
     */
    WITHOUT_DIGITAL_ASSET(): void {
        this.addOptionsAndSetValues(Options.WithoutDigitalAsset.name);
    }

    /**
     * Option: CREATE_NEW_DOCUMENT
     * @description Register options.
     */
    CREATE_NEW_DOCUMENT(): void {
        this.addOptionsAndSetValues(Options.CreateNewDocument.name);
    }

    /**
     * Option: ACTIVE_DOCUMENT
     * @description Register options.
     */
    ACTIVE_DOCUMENT(): void {
        this.addOptionsAndSetValues(Options.ActiveDocument.name);
    }

    /**
     * Option: SELECT_START_PAGE
     * @description Register options.
     */
    SELECT_START_PAGE(): void {
        this.addOptionsAndSetValues(Options.SelectStartPage.name);
    }

    /**
     * Option: SHOW_PAGINATION
     * @description Register options.
     */
    SHOW_PAGINATION(): void {
        this.addOptionsAndSetValues(Options.ShowPagination.name);
    }


    /**
     * @method  getValues(): IOptionsPaginationValues
     * @description (EN) Returns an object with all registered options and after registering it destroyed.
     * @description (IT) Torna un oggetto con tutte opzioni registrate e dopo distruge registrò.
     * @returns IOptionsPaginationValues
     */
    getValues(): IOptionsPaginationValues {
        let objOfValues: any = {};
        let DownloadDigitalAsset: string = Options.DownloadDigitalAsset.name;
        let WithoutDigitalAsset: string = Options.WithoutDigitalAsset.name;
        let CreateNewDocument: string = Options.CreateNewDocument.name;
        let ActiveDocument: string = Options.ActiveDocument.name;
        let SelectStartPage: string = Options.SelectStartPage.name;
        let SelectPage: string = 'SelectPage';
        let PaginationMode: string = 'PaginationMode';
        let ShowPagination: string = Options.ShowPagination.name;

        // DownloadDigitalAsset
        if(!!this.registerOptions[DownloadDigitalAsset]){
            objOfValues[DownloadDigitalAsset] = this.registerOptions[DownloadDigitalAsset].value;
        }
        
        // WithoutDigitalAsset
        if(!!this.registerOptions[WithoutDigitalAsset]){
            objOfValues[WithoutDigitalAsset] = this.registerOptions[WithoutDigitalAsset].value;
        }

        // CreateNewDocument
        if(!!this.registerOptions[CreateNewDocument]){
            objOfValues[CreateNewDocument] = this.registerOptions[CreateNewDocument].value;
        }

        // ActiveDocument
        if(!!this.registerOptions[ActiveDocument]){
            objOfValues[ActiveDocument] = this.registerOptions[ActiveDocument].value;
        }

        // SelectStartPage
        if(!!this.registerOptions[SelectStartPage]){
            objOfValues[SelectStartPage] = this.registerOptions[SelectStartPage].value;

            if(objOfValues[SelectStartPage]){
                // SelectPage
                if(!!this.registerOptions[SelectPage]){
                    objOfValues[SelectPage] = this.registerOptions[SelectPage].text;
                }
    
                // PaginationMode
                if(!!PaginationMode){
                    let arrPaginationModes: any [] = this.registerOptions[PaginationMode];
    
                    for (let i = 0; i < arrPaginationModes.length; i++) {
                        const element = arrPaginationModes[i];
                        if(element.value){
                            objOfValues['PaginationMode'] = element.text;
                        }
                    }
                }
            }else{
                objOfValues[SelectPage] = null;
                objOfValues['PaginationMode'] = null;
            }
        }

        

        // ShowPagination
        if(!!this.registerOptions[ShowPagination]){
            objOfValues[ShowPagination] = this.registerOptions[ShowPagination].value;
        }

        //this.destroyRegisterOfOptions();
        return objOfValues;
    }

    private addOptionsAndSetValues(type: string){
        let Option: any = Options;
        
        // add options
        let option = new Option[type]();

        // set values
        option.setValue(this.registerOptions);
    }

    private destroyRegisterOfOptions() {
        this.registerOptions = null;
    }
}
