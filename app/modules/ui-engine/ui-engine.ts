class UIEngine {
    static _variables:any = {};
    static _actions: any= {};

    static setVariable(name: string, value: any): void{
        UIEngine._variables[name] = value;
    }

    static getVariable(name: string){
        return UIEngine._variables[name];
    }

    static setAction(nameAction: string, event: (argument: any) => void ){
        UIEngine._actions[nameAction] = event;
    }

    static callAction(nameAction: string, obj?: any){
        UIEngine._actions[nameAction](obj);
    }
}