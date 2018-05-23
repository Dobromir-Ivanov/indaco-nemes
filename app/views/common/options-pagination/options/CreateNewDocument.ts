//@include './option.js'
import { Option } from './option';

export class CreateNewDocument extends Option{
    private text: string = "Create new document";
    static self: any = {};

    constructor(){
        super('CreateNewDocument')

        _.checkbox({id: this.id ,text: this.text, value: true, onClick: this.onClick})

        CreateNewDocument.self = this;
    };

    private onClick(): void {
        let self: this = CreateNewDocument.self;

        // get buttons
        let thisBtn = q.get({id: self.id});
        let activeDocumentBtn = q.get({id: 'ActiveDocument'});
        let selectStartPageBtn = q.get({id: 'SelectStartPage'});

        try {
            app.activeDocument;

            if (thisBtn.value) {
                activeDocumentBtn.value = false;
                selectStartPageBtn.value = false;
                selectStartPageBtn.visible = false;
            }else{
                thisBtn.value = false;
                activeDocumentBtn.value = true;
            }

        } catch (error) {
            thisBtn.value = true;
            activeDocumentBtn.value = false;
            selectStartPageBtn.value = false;
        }
    }
}