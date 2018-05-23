var UIEngine = /** @class */ (function () {
    function UIEngine() {
    }
    UIEngine.setVariable = function (name, value) {
        UIEngine._variables[name] = value;
    };
    UIEngine.getVariable = function (name) {
        return UIEngine._variables[name];
    };
    UIEngine.setAction = function (nameAction, event) {
        UIEngine._actions[nameAction] = event;
    };
    UIEngine.callAction = function (nameAction, obj) {
        UIEngine._actions[nameAction](obj);
    };
    UIEngine._variables = {};
    UIEngine._actions = {};
    return UIEngine;
}());
