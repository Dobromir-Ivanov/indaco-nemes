var PAGINATION_ENGINE_GLOBAL_FUNCTIONS = /** @class */ (function () {
    function PAGINATION_ENGINE_GLOBAL_FUNCTIONS() {
    }
    PAGINATION_ENGINE_GLOBAL_FUNCTIONS.createColor = function (valueColor, rootDocument, fileName) {
        var color;
        var existColor;
        var colorValue = valueColor.split(',');
        if (colorValue.length != 4) {
            colorValue = ['0', '0', '0', '100'];
        }
        var name = "C=" + colorValue[0] + " M= " + colorValue[1] + " Y= " + colorValue[2] + " K= " + colorValue[3];
        var value = [parseInt(colorValue[0]), parseInt(colorValue[1]), parseInt(colorValue[2]), parseInt(colorValue[3])];
        // Get exist color
        color = rootDocument.colors.itemByName(name);
        if (!color.isValid) {
            color = rootDocument.colors.add({ name: name, colorValue: value });
        }
        return color;
    };
    return PAGINATION_ENGINE_GLOBAL_FUNCTIONS;
}());
