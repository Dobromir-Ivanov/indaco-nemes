import { IPaginationSettings } from "../../../../../../../interfaces/pagination-settings/pagination-settings-interface";

export class SettingPaginationService {

    constructor(paginationSettings: IPaginationSettings){

        if(paginationSettings != undefined){
            PAGINATION_ENGINE_GLOBAL_VARIABLES.digitalAssetDirectory = paginationSettings.imagesFolder;
        }
    }

    /** 
     * @function createNewDocument()
     * @description It takes the value (boolean) of the display of the document. Depends on the condition, only creates new document / creates a new document and saves it in the previous selected directory.
     * @description (IT) Prende il valore (booleano) de la visualizzazione del documento. Dipende dalla condizione, solo crea nuovo documento / crea un nuovo documento e lo salva nella directory selezionata precedente.
    */
    createNewDocument(): Document {
        let document: Document = null;

        let data: Date = new Date();
        let nameFile: string = 'InDaCo-Pagination-' + `${ data.getDay() }_${ data.getMonth() }_${ data.getFullYear() }.indd`;
        let selectDirectory: Folder = Folder.selectDialog(i18n.__('Set directory for save indesign file'));

        if(selectDirectory === null){
            alert(i18n.__('Setting the directory is mandatory'));
            this.createNewDocument();
        }

        let pathWorkDocument = selectDirectory.fsName + '\\' + nameFile;

        document = app.documents.add(false);
        document.save(File(pathWorkDocument));
        document.close();
        document = app.open(File(pathWorkDocument), false);

        return document;
    }
}
