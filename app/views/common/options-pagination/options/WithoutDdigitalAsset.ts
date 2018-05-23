//@include './option.js'
import { Option } from './option';

export class WithoutDigitalAsset extends Option {
    private text:string = 'Without digital asset';
    static self: any = {};

    constructor(){
        super('WithoutDigitalAsset');

        _.checkbox({id: this.id, text: this.text, onClick: this.onClick})
        WithoutDigitalAsset.self = this;
    };

    private onClick(): void {
        let self: this = WithoutDigitalAsset.self;

        // get buttons
        let thisBtn = q.get({id: self.id});
        let downloadDigitalAssetBtn = q.get({id: 'DownloadDigitalAsset'});

        if (thisBtn.value && downloadDigitalAssetBtn != null) {
            downloadDigitalAssetBtn.value = false;
        }
    }
}