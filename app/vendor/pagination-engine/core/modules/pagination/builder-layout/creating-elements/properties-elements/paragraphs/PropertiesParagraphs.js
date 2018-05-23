"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var notifier_1 = require("../../../../../../../../../services/notifier");
var PropertiesParagraphs = /** @class */ (function () {
    /**
    * Properties paragraphs
    * @name PropertiesParagraphs
    * @param textFream: TextFrame
    * @method isMatch(properties: ITableProperties): boolean
    * @method applied(): void
    */
    function PropertiesParagraphs(textFream) {
        this.numberPageKey = '#PageNumber';
        this.textFream = textFream;
    }
    /**
     * @param properties ITableProperties
     */
    PropertiesParagraphs.prototype.isMatch = function (properties) {
        var respons = false;
        if (properties.hasOwnProperty('paragraphs') && properties.paragraphs.length > 0) {
            respons = true;
            this.properties = properties;
        }
        return respons;
    };
    PropertiesParagraphs.prototype.applied = function () {
        var arrOfParagraphs = this.properties.paragraphs;
        for (var i = 0; i < arrOfParagraphs.length; i++) {
            var paragraphProperties = arrOfParagraphs[i];
            try {
                this.addParagraph(this.textFream, paragraphProperties);
                // apply paragraph style 
                this.textFream.paragraphs.item(i).applyParagraphStyle(PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document.paragraphStyles.itemByName(paragraphProperties.appliedParagraphStyle));
                if (this.textFream.overflows) {
                    this.textFream.textFramePreferences.autoSizingType = AutoSizingTypeEnum.HEIGHT_ONLY;
                    //textFrame.fit( FitOptions.PROPORTIONALLY);
                }
            }
            catch (error) {
                notifier_1.Notifier.error("Error from TextFrames.paragraphs[" + i + "] \n\n" + error);
            }
        }
        this.textFream.textFramePreferences.autoSizingType = AutoSizingTypeEnum.OFF;
    };
    PropertiesParagraphs.prototype.addParagraph = function (textFrame, paragraphProperties) {
        try {
            if (paragraphProperties.contents == this.numberPageKey) {
                textFrame.contents = SpecialCharacters.AUTO_PAGE_NUMBER;
                textFrame.fit(FitOptions.PROPORTIONALLY);
            }
            else {
                textFrame.contents += textFrame.paragraphs.length == 0 ? paragraphProperties.contents : "\r" + paragraphProperties.contents;
            }
        }
        catch (error) {
            throw 'Imposible create.\n\n' + +error + '\n\n' + $.fileName;
        }
        /**
         * Set Paragraph properties
         * *************************
         * - upperCase
         */
        var fontFormatting = paragraphProperties.fontFormatting;
        if (paragraphProperties.hasOwnProperty('fontFormatting') && fontFormatting != null) {
            if (fontFormatting == 'upperCase') {
                var paragraph = textFrame.paragraphs.firstItem();
                paragraph.changecase(ChangecaseMode.UPPERCASE);
            }
        }
    };
    return PropertiesParagraphs;
}());
exports.PropertiesParagraphs = PropertiesParagraphs;
