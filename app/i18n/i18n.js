"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//@include "./../modules/fs/fs.js"
var fs_1 = require("./../modules/fs/fs");
var I18n = /** @class */ (function () {
    function I18n() {
    }
    I18n.prototype.__ = function (frase) {
        var translite;
        var regex = /\w+/gm;
        var matchLabel = frase.toLowerCase().match(regex);
        var label = matchLabel.join('_');
        if (this.dictionary.hasOwnProperty(label)) {
            translite = this.dictionary[label];
        }
        else {
            $.writeln("Not exist translite on the frase ->" + frase);
            this.dictionary[label] = frase;
            $.writeln("Write empty frase from translite file!");
            fs_1.FS.write(File(this.queryPath), this.dictionary);
            translite = frase;
        }
        return translite;
    };
    I18n.prototype.configure = function (config) { };
    ;
    I18n.prototype.setLocale = function (local) {
        this.local = local;
        this.queryPath = GLOBAL_VARIABLES.app_base_path + ("/app/i18n/locales/" + local + ".json");
        this.getDictionary.call(this, local);
    };
    ;
    I18n.prototype.getDictionary = function (local) {
        var file = File(this.queryPath);
        // create new translite file
        if (!file.exists) {
            $.writeln('Not exist translite file.');
            $.writeln("Create file: " + this.queryPath);
            file = new File(this.queryPath);
            fs_1.FS.write(file, {});
        }
        try {
            this.dictionary = fs_1.FS.readJSON(file);
        }
        catch (error) {
            $.writeln(error);
        }
    };
    return I18n;
}());
exports.I18n = I18n;
