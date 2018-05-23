"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var SettingPaginationService = /** @class */ (function () {
    function SettingPaginationService(paginationSettings) {
        if (paginationSettings != undefined) {
            PAGINATION_ENGINE_GLOBAL_VARIABLES.digitalAssetDirectory = paginationSettings.imagesFolder;
        }
    }
    /**
     * @function createNewDocument()
     * @description It takes the value (boolean) of the display of the document. Depends on the condition, only creates new document / creates a new document and saves it in the previous selected directory.
     * @description (IT) Prende il valore (booleano) de la visualizzazione del documento. Dipende dalla condizione, solo crea nuovo documento / crea un nuovo documento e lo salva nella directory selezionata precedente.
    */
    SettingPaginationService.prototype.createNewDocument = function () {
        var document = null;
        var data = new Date();
        var nameFile = 'InDaCo-Pagination-' + (data.getDay() + "_" + data.getMonth() + "_" + data.getFullYear() + ".indd");
        var selectDirectory = Folder.selectDialog(i18n.__('Set directory for save indesign file'));
        if (selectDirectory === null) {
            alert(i18n.__('Setting the directory is mandatory'));
            this.createNewDocument();
        }
        var pathWorkDocument = selectDirectory.fsName + '\\' + nameFile;
        document = app.documents.add(false);
        document.save(File(pathWorkDocument));
        document.close();
        document = app.open(File(pathWorkDocument), false);
        return document;
    };
    return SettingPaginationService;
}());
exports.SettingPaginationService = SettingPaginationService;
