//@include './option.js'
import { Option } from './option';

export class ActiveDocument extends Option {
    private text: string = 'Active document';
    static self: any = {};

    constructor(){
        super('ActiveDocument')
        _.checkbox({id: this.id, text: this.text, onClick: this.onClick})

        ActiveDocument.self = this;
    };

    private onClick(): void {
        let self: this = ActiveDocument.self;

        // get buttons
        let thisBtn = q.get({id: self.id});
        let createNewDocumentBtn = q.get({id: 'CreateNewDocument'});
        let selectStartPageBtn = q.get({id: 'SelectStartPage'});
        let selectStartPageContentGroup = q.get({id: 'select_page_content'});

        try {
            app.activeDocument;

            if(thisBtn.value){
                createNewDocumentBtn.value = false;
                selectStartPageBtn.value = false;
                selectStartPageBtn.visible = true;
                if(selectStartPageContentGroup.visible){
                    selectStartPageContentGroup.visible = false;
                };
            }else{
                createNewDocumentBtn.value = true;
                selectStartPageBtn.value = false;
                thisBtn.value = false;
            }

        } catch (error) {
            createNewDocumentBtn.value = true;
            thisBtn.value = false;
            selectStartPageBtn.value = false;
        }
    }
}