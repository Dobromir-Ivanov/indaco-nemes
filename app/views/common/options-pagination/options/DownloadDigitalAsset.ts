//@include './option.js'
import { Option } from './option';

export class DownloadDigitalAsset extends Option {
    private text:string = 'Download digital asset';
    static self: any = {};

    constructor(){
        super('DownloadDigitalAsset');
        
        _.checkbox({id: this.id, text: this.text, onClick: this.onClick})

        DownloadDigitalAsset.self = this;
    };
    onClick(): void {
       
    }
}