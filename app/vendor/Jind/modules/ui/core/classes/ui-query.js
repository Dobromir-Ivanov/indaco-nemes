"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var UiQuery = /** @class */ (function () {
    function UiQuery() {
        this.repository = {};
    }
    UiQuery.prototype.addFromRepository = function (param, element) {
        // add id
        if (param.hasOwnProperty('id')) {
            // contol if exist this id
            /*if(this.repository.hasOwnProperty(param.id)){
                $.writeln(`Impossible to add this ID(${param.id}), is already existing!`)
            }else{
                this.repository[param.id] = element;
            }*/
            this.repository[param.id] = element;
        }
        // add classe
        if (param.hasOwnProperty('classe')) {
            // contol if exist this classe
            if (this.repository.hasOwnProperty(param.classe)) {
                this.repository[param.classe].push(element);
            }
            else {
                this.repository[param.classe] = [element];
            }
            //this.repository[param.classe] = [element];
        }
    };
    // id or classe
    UiQuery.prototype.get = function (param) {
        var repository = this.repository;
        for (var key in param) {
            if (key == 'id' || key == 'classe') {
                if (repository.hasOwnProperty(param[key])) {
                    var element = repository[param[key]];
                    return element;
                }
            }
        }
        $.writeln('Not exist ' + param + ' from UiQuery repository.');
        return null;
    };
    return UiQuery;
}());
exports.Query = new UiQuery();
