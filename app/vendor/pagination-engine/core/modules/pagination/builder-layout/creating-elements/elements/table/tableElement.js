"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = Object.setPrototypeOf ||
        ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
        function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
// Element
//@include '../abstract-classes/element.js'
var element_1 = require("../abstract-classes/element");
var notifier_1 = require("../../../../../../../../../services/notifier");
var TableElement = /** @class */ (function (_super) {
    __extends(TableElement, _super);
    function TableElement(properties, page, PropertiesManeger) {
        var _this = _super.call(this, properties, page, PropertiesManeger) || this;
        _this.createIndesignElement.call(_this);
        return _this;
    }
    TableElement.prototype.createIndesignElement = function () {
        //let self: this = this;
        var properties = this.properties;
        var table;
        var bodyTable;
        var doc = PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document;
        // create body table
        try {
            var bodyTableProperties = {
                geometricBounds: properties.geometricBounds
            };
            bodyTable = this.page.textFrames.add(bodyTableProperties);
            if (this.page.parent.constructor.name != MasterSpread.name) {
                bodyTable.textFramePreferences.autoSizingType = AutoSizingTypeEnum.HEIGHT_ONLY;
            }
            if (properties.hasOwnProperty('textFramePreferences')) {
                for (var preferences in properties.textFramePreferences) {
                    if (preferences == 'textColumnCount') {
                        bodyTable.textFramePreferences.textColumnCount = properties.textFramePreferences.textColumnCount;
                    }
                }
            }
        }
        catch (error) {
            notifier_1.Notifier.error(error);
            $.bp(true);
        }
        // create table
        try {
            table = bodyTable.tables.add(properties);
            /*let pageHeight: any = app.documentPreferences.pageHeight;
            let pageWidth: any = app.documentPreferences.pageWidth;
            bodyTable.geometricBounds = [0,0,pageHeight,pageWidth];*/
        }
        catch (error) {
            notifier_1.Notifier.error('Not posible creating table. \n' + JSON.stringify(properties) + '\n\n' + error + '\n\n' + $.fileName);
            //$.bp(true);
            return;
        }
        //bodyTable.textFramePreferences.textColumnCount = 5;
        /**
         * @description Imlement Behavioral Disign Patterns (Chain of Resp.)
         *
         * Set Table properties
         * *************************
         * - columnsWidth
         * - rowsHeight
         * - styles
         * - images
         * - textLists
         * - greps
         */
        var tablePropertiesKeys = [
            new this.PropertiesManeger.PropertiesColumnsWidth(table),
            new this.PropertiesManeger.PropertiesRowsHeight(table),
            new this.PropertiesManeger.PropertiesStyle(table),
            new this.PropertiesManeger.PropertiesImages(table, bodyTable, this.PropertiesManeger),
            new this.PropertiesManeger.PropertiesTextLists(table),
            new this.PropertiesManeger.PropertiesGreps(table)
        ];
        for (var i = 0; i < tablePropertiesKeys.length; i++) {
            var tableProperties = tablePropertiesKeys[i];
            if (tableProperties.isMatch(properties)) {
                tableProperties.applied();
            }
        }
        // merge cells
        this.mergeCells(table);
        //bodyTable.textFramePreferences.textColumnCount = 1;
        bodyTable.textFramePreferences.autoSizingType = AutoSizingTypeEnum.OFF;
        this.applyPositionAndSaveLastElement(bodyTable, properties);
        /**
         * attach events
         * -------------
         * @description If exists properties events, using parant class method attachElementEvents()
         */
        if (properties.events != null) {
            this.attachElementEvents(bodyTable, properties);
        }
        // set origin size on the table
        bodyTable.fit(FitOptions.FRAME_TO_CONTENT);
        this.table = table;
    };
    /*getSource(): Table {
        return this.table;
    }*/
    TableElement.prototype.mergeCells = function (table) {
        var mergeTop = '~T';
        var mergeLeft = '~L';
        var tableRows = table.rows;
        for (var i = 0; i < tableRows.length; i++) {
            for (var x = 0; x < table.rows[i].cells.length; x++) {
                var cell = table.rows[i].cells[x];
                if (cell.paragraphs.length > 0) {
                    if (cell.paragraphs[0].contents == mergeLeft) {
                        cell.paragraphs[0].contents = "";
                        cell.merge(table.rows[i].cells[x - 1]);
                        x--;
                    }
                }
            }
        }
        // columns
        var tableColumn = table.columns;
        for (var i = 0; i < tableColumn.length; i++) {
            for (var x = 0; x < tableColumn[i].cells.length; x++) {
                var cell = table.columns[i].cells[x];
                if (cell.paragraphs.length > 0) {
                    if (cell.paragraphs[0].contents == mergeTop) {
                        cell.paragraphs[0].contents = "";
                        // TODO: Modification of data layer
                        try {
                            cell.merge(table.columns[i].cells[x - 1]);
                            x--;
                        }
                        catch (error) { }
                    }
                }
            }
        }
    };
    return TableElement;
}(element_1.Element));
exports.TableElement = TableElement;
