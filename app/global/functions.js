var GLOBAL_FUNCTIONS = /** @class */ (function () {
    function GLOBAL_FUNCTIONS() {
    }
    GLOBAL_FUNCTIONS.speedTest = function (func) {
        var start = new Date().getTime();
        func();
        var end = new Date().getTime();
        var time = (end - start) / 1000;
        $.writeln('Time is: ' + time);
    };
    GLOBAL_FUNCTIONS.array_values = function (array, property) {
        var arr = [];
        for (var i = 0; i < array.length; i++) {
            var element = array[i];
            var res = element[property];
            arr[i] = res;
        }
        return arr;
    };
    GLOBAL_FUNCTIONS.array_get_by = function (array, property, value) {
        var obj = {};
        for (var i = 0; i < array.length; i++) {
            var element = array[i];
            if (element[property] == value) {
                obj = element;
            }
        }
        return obj;
    };
    GLOBAL_FUNCTIONS.extend_object = function (defaults, options) {
        var extended = {};
        var prop;
        for (prop in defaults) {
            if (Object.prototype.hasOwnProperty.call(defaults, prop)) {
                extended[prop] = defaults[prop];
            }
        }
        for (prop in options) {
            if (Object.prototype.hasOwnProperty.call(options, prop)) {
                extended[prop] = options[prop];
            }
        }
        return extended;
    };
    GLOBAL_FUNCTIONS.clone_object = function (obj) {
        if (null == obj || "object" != typeof obj)
            return obj;
        var copy = obj.constructor();
        for (var attr in obj) {
            if (obj.hasOwnProperty(attr))
                copy[attr] = obj[attr];
        }
        return copy;
    };
    return GLOBAL_FUNCTIONS;
}());
