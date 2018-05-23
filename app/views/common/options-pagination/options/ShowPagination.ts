//@include './option.js'
import { Option } from './option';

export class ShowPagination extends Option {
    private text: string = 'Show pagination';
    static self: any = {};

    constructor(){
        super('ShowPagination')
        _.checkbox({id: this.id, text: this.text})

        //ShowPagination.self = this;
    };
}
