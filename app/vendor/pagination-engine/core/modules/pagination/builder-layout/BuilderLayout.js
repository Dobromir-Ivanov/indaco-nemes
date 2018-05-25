"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Include dependents
//^^^^^^^^^^^^^^^^^^^^
//@include "../../../view/progress-pagination/progress-pagination.js"
var progress_pagination_js_1 = require("../../../view/progress-pagination/progress-pagination.js");
//@include "./style/style.js"
var style_1 = require("./style/style");
//@include "./master-spread/master.js"
var master_1 = require("./master-spread/master");
//@include "./creating-elements/BuilderElements.js"
var BuilderElements_1 = require("./creating-elements/BuilderElements");
var notifier_1 = require("../../../../../../services/notifier");
//@include "../enums/types-style/types-style-enum.js"
var types_style_enum_1 = require("../enums/types-style/types-style-enum");
var BuilderLayout = /** @class */ (function () {
    function BuilderLayout(layout, rootDocument) {
        this.progressPagination = new progress_pagination_js_1.ProgressPagination();
        this.layout = layout;
        this.rootDocument = rootDocument;
        // create styles
        this.createStyles(this.layout.styles);
        // create mastro pages
        this.createMasterPages(this.layout.masters);
        // create layout content
        this.createLayoutContent(this.layout.content);
        app.open(this.rootDocument.fullName, true);
    }
    BuilderLayout.prototype.createStyles = function (styles /*IPaginationStyles*/) {
        var self = this;
        var createStyles = function (styles, typeStyle) {
            self.progressPagination.show();
            for (var i = 0; i < styles.length; i++) {
                var properties = styles[i];
                var style = new style_1.Style(properties, self.rootDocument, typeStyle);
                self.progressPagination.print("Create styles " + typeStyle + " -> " + (i + 1) + "/" + styles.length);
            }
        };
        if (styles.constructor.name == 'Array')
            notifier_1.Notifier.error('Error from ');
        // Get Paragraph styles
        if (styles.hasOwnProperty(types_style_enum_1.ETypeStyle.paragraphs)) {
            var paragraphStyles = styles.paragraphs;
            createStyles(paragraphStyles, types_style_enum_1.ETypeStyle.paragraphs);
        }
        // Get Cell styles
        if (styles.hasOwnProperty(types_style_enum_1.ETypeStyle.cells)) {
            var cellStyles = styles.cells;
            createStyles(cellStyles, types_style_enum_1.ETypeStyle.cells);
        }
    };
    BuilderLayout.prototype.createMasterPages = function (masters) {
        if (masters != undefined) {
            var self = this;
            self.progressPagination.show();
            for (var i = 0; i < masters.length; i++) {
                var properties = masters[i];
                var master = new master_1.Master(properties, self.rootDocument, self.progressPagination);
                self.progressPagination.print("Create MasterSpreads -> " + (i + 1) + "/" + masters.length);
            }
        }
    };
    BuilderLayout.prototype.createLayoutContent = function (content) {
        var _this = this;
        var self = this;
        self.progressPagination.show();
        GLOBAL_FUNCTIONS.speedTest(function () {
            new BuilderElements_1.BuilderElements(content, _this.rootDocument.pages.firstItem(), self.progressPagination);
        });
    };
    return BuilderLayout;
}());
exports.BuilderLayout = BuilderLayout;
