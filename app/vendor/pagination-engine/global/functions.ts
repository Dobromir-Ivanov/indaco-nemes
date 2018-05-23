class PAGINATION_ENGINE_GLOBAL_FUNCTIONS {
    static createColor(valueColor: string, rootDocument: Document, fileName: string): Color {
        let color: Color;
        let existColor: Color;
        
        let colorValue: string[] = valueColor.split(',');

        if(colorValue.length != 4){
            colorValue = ['0', '0', '0', '100'];
        }
        let name: string = `C=${colorValue[0]} M= ${colorValue[1]} Y= ${colorValue[2]} K= ${colorValue[3]}`; 
        let value: number [] = [parseInt(colorValue[0]), parseInt(colorValue[1]), parseInt(colorValue[2]), parseInt(colorValue[3])];

        // Get exist color
        color = rootDocument.colors.itemByName(name);

        if(!color.isValid){
            color = rootDocument.colors.add({name: name, colorValue: value});
        }

        return color;
    }
}