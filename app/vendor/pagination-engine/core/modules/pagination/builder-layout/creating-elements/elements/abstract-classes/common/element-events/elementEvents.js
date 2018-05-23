"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Events Modules
//@include './events/all-element-events.js'
var EventModule = require("./events/all-element-events");
//TEST@include '../../../../properties-elements/all-properties.js'
var PropertiesManeger = require("../../../../properties-elements/all-properties");
function GetAllElementEvents() {
    var allElementEvents = [
        new EventModule.ConcatOnNextPage(PropertiesManeger),
        new EventModule.MoveToNextPage()
    ];
    return allElementEvents;
}
exports.GetAllElementEvents = GetAllElementEvents;
