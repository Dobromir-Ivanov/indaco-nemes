"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function UiIndesign(q) {
    var UI_Elements = {};
    var PARENT = {};
    var registerWindows = [];
    var elementsPrimary = [
        'image',
        'button',
        'listbox',
        'edittext',
        'checkbox',
        'treeview',
        'iconbutton',
        'statictext',
        'radiobutton',
        'progressbar',
        'dropdownlist'
    ];
    var elementsContents = [
        'panel',
        'group',
        'window',
        'scrollbar'
    ];
    var _loop_1 = function (i) {
        var type = elementsContents[i];
        UI_Elements[type] = function (params) {
            if (type == 'window') {
                return createWindowElement(params);
            }
            else {
                return createContentElements(type, params);
            }
        };
    };
    // Create Content Elements
    for (var i = 0; i < elementsContents.length; i++) {
        _loop_1(i);
    }
    var _loop_2 = function (i) {
        var type = elementsPrimary[i];
        UI_Elements[type] = function (params) {
            createElement(type, params);
        };
    };
    // Create Primary Elements
    for (var i = 0; i < elementsPrimary.length; i++) {
        _loop_2(i);
    }
    // Create Window Element
    function createWindowElement(params) {
        PARENT = new Window(params.type, params.title);
        delete params.type;
        setProperties(PARENT, params);
        return {
            add: function () {
                PARENT.show();
            }
        };
    }
    // Create Content Elements
    function createContentElements(type, params) {
        var parent = PARENT;
        setContentParent(createContent(type, params));
        return {
            add: function (elements) {
                setContentParent(parent);
            }
        };
    }
    function createContent(type, params) {
        var element = PARENT.add(type);
        setProperties(element, params);
        return element;
    }
    function setContentParent(parent) {
        PARENT = parent;
    }
    function setProperties(element, params) {
        if (params != null) {
            q.addFromRepository(params, element);
            applayedParamsToElement(params, element);
        }
    }
    function applayedParamsToElement(params, element) {
        for (var key in params) {
            try {
                element[key] = params[key];
            }
            catch (error) {
                $.writeln("error: param (" + key + ") not applayed to element(" + element + ").");
            }
        }
    }
    function createElement(type, params) {
        try {
            var element = PARENT.add(type, undefined, params.items);
            delete params.items;
            setProperties(element, params);
        }
        catch (error) {
            $.writeln(error);
        }
    }
    return UI_Elements;
}
exports.UiIndesign = UiIndesign;
