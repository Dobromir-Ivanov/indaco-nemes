// UI
//@include "./modules/ui/ui.js"
import { UI, UiQuery } from './modules/ui/ui';
import { IJind } from './interfaces/jind-interface';
//include "./modules/ui/core.js"



// Http
//@include "./modules/socket/http.js"
import { Http } from './modules/socket/http';

export class Jind {
    //static UI: UI = new UI();
    static UI = UI;
    static UiQuery = UiQuery;
    static Http: Http = new Http();

    static extends(obj: any, extensions: any): void{
        for (const key in extensions) {
            obj[key] = new extensions[key](obj, key);
        }
    }
}