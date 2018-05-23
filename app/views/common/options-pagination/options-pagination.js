"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//@include "./all-pagination-options.js"
var Options = require("./all-pagination-options");
var OptionsPagination = /** @class */ (function () {
    function OptionsPagination() {
        this.registerOptions = {};
    }
    /**
     * Option: DOWNLOAD_DIGITAL_ASSET
     * @description Register options.
     */
    OptionsPagination.prototype.DOWNLOAD_DIGITAL_ASSET = function () {
        this.addOptionsAndSetValues(Options.DownloadDigitalAsset.name);
    };
    /**
     * Option: WITHOUT_DIGITAL_ASSET
     * @description Register options.
     */
    OptionsPagination.prototype.WITHOUT_DIGITAL_ASSET = function () {
        this.addOptionsAndSetValues(Options.WithoutDigitalAsset.name);
    };
    /**
     * Option: CREATE_NEW_DOCUMENT
     * @description Register options.
     */
    OptionsPagination.prototype.CREATE_NEW_DOCUMENT = function () {
        this.addOptionsAndSetValues(Options.CreateNewDocument.name);
    };
    /**
     * Option: ACTIVE_DOCUMENT
     * @description Register options.
     */
    OptionsPagination.prototype.ACTIVE_DOCUMENT = function () {
        this.addOptionsAndSetValues(Options.ActiveDocument.name);
    };
    /**
     * Option: SELECT_START_PAGE
     * @description Register options.
     */
    OptionsPagination.prototype.SELECT_START_PAGE = function () {
        this.addOptionsAndSetValues(Options.SelectStartPage.name);
    };
    /**
     * Option: SHOW_PAGINATION
     * @description Register options.
     */
    OptionsPagination.prototype.SHOW_PAGINATION = function () {
        this.addOptionsAndSetValues(Options.ShowPagination.name);
    };
    /**
     * @method  getValues(): IOptionsPaginationValues
     * @description (EN) Returns an object with all registered options and after registering it destroyed.
     * @description (IT) Torna un oggetto con tutte opzioni registrate e dopo distruge registrò.
     * @returns IOptionsPaginationValues
     */
    OptionsPagination.prototype.getValues = function () {
        var objOfValues = {};
        var DownloadDigitalAsset = Options.DownloadDigitalAsset.name;
        var WithoutDigitalAsset = Options.WithoutDigitalAsset.name;
        var CreateNewDocument = Options.CreateNewDocument.name;
        var ActiveDocument = Options.ActiveDocument.name;
        var SelectStartPage = Options.SelectStartPage.name;
        var SelectPage = 'SelectPage';
        var PaginationMode = 'PaginationMode';
        var ShowPagination = Options.ShowPagination.name;
        // DownloadDigitalAsset
        if (!!this.registerOptions[DownloadDigitalAsset]) {
            objOfValues[DownloadDigitalAsset] = this.registerOptions[DownloadDigitalAsset].value;
        }
        // WithoutDigitalAsset
        if (!!this.registerOptions[WithoutDigitalAsset]) {
            objOfValues[WithoutDigitalAsset] = this.registerOptions[WithoutDigitalAsset].value;
        }
        // CreateNewDocument
        if (!!this.registerOptions[CreateNewDocument]) {
            objOfValues[CreateNewDocument] = this.registerOptions[CreateNewDocument].value;
        }
        // ActiveDocument
        if (!!this.registerOptions[ActiveDocument]) {
            objOfValues[ActiveDocument] = this.registerOptions[ActiveDocument].value;
        }
        // SelectStartPage
        if (!!this.registerOptions[SelectStartPage]) {
            objOfValues[SelectStartPage] = this.registerOptions[SelectStartPage].value;
            if (objOfValues[SelectStartPage]) {
                // SelectPage
                if (!!this.registerOptions[SelectPage]) {
                    objOfValues[SelectPage] = this.registerOptions[SelectPage].text;
                }
                // PaginationMode
                if (!!PaginationMode) {
                    var arrPaginationModes = this.registerOptions[PaginationMode];
                    for (var i = 0; i < arrPaginationModes.length; i++) {
                        var element = arrPaginationModes[i];
                        if (element.value) {
                            objOfValues['PaginationMode'] = element.text;
                        }
                    }
                }
            }
            else {
                objOfValues[SelectPage] = null;
                objOfValues['PaginationMode'] = null;
            }
        }
        // ShowPagination
        if (!!this.registerOptions[ShowPagination]) {
            objOfValues[ShowPagination] = this.registerOptions[ShowPagination].value;
        }
        //this.destroyRegisterOfOptions();
        return objOfValues;
    };
    OptionsPagination.prototype.addOptionsAndSetValues = function (type) {
        var Option = Options;
        // add options
        var option = new Option[type]();
        // set values
        option.setValue(this.registerOptions);
    };
    OptionsPagination.prototype.destroyRegisterOfOptions = function () {
        this.registerOptions = null;
    };
    return OptionsPagination;
}());
exports.OptionsPagination = OptionsPagination;
