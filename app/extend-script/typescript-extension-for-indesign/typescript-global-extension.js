// Set module variable
var exports = {};
var require = function(path){
    return exports;
};

Object.prototype.defineProperty = function (prototype, prototypeName, value) {
    try {
        prototype[prototypeName] = value;
    } catch (error) {
        $.writeln(error);
    }
 };