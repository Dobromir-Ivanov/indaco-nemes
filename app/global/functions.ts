class GLOBAL_FUNCTIONS {
    static speedTest(func: () => any): void{
        let start: number = new Date().getTime();
        func();
        let end: number = new Date().getTime();
        let time: number = (end - start) / 1000;
        $.writeln('Time is: ' + time);
    }

    static array_values(array: any[], property: string): string []{
        let arr: any[] = [];

        for (let i = 0; i < array.length; i++) {
            const element = array[i];
            const res = element[property];
            arr[i] = res;
        }

        return arr;
    }

    static array_get_by(array: any[], property: string, value: string): any{
        let obj: any = {};

        for (let i = 0; i < array.length; i++) {
            const element = array[i];

            if(element[property] == value){
                obj = element;
            }
        }

        return obj;
    }

    static extend_object = ( defaults: any, options: any ): any => {
        var extended: any = {};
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

    static clone_object = (obj: any): Object => {
        if (null == obj || "object" != typeof obj) return obj;
        var copy: any = obj.constructor();
        for (var attr in obj) {
            if (obj.hasOwnProperty(attr)) copy[attr] = obj[attr];
        }
        return copy;
    }
}