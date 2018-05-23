//@include './option.js'
import { Option } from './option';

export class SelectStartPage extends Option {
    private text: string = 'Select start page;';
    private idContent = 'select_page_content';
    static self: any = {};

    constructor(){
        super('SelectStartPage');

        _.checkbox({id: this.id, text: this.text, value: false, visible: false, onClick: this.onClick});
        _.group({id: this.idContent, orientation: "column", spacing:5, margins:[20, 5, 0, 0], alignChildren:"left", visible: false}).add([
            _.edittext({id: 'SelectStartPage_index_page', text: 1}),
            _.radiobutton({classe:'PaginationMode', text: 'Overwrite'}),
            _.radiobutton({classe:'PaginationMode', text: 'Add new page (AFTER)', value: true}),
            _.radiobutton({classe:'PaginationMode', text: 'Delete contents and write'})
        ])

        SelectStartPage.self = this;
        this.attachEvents();
    };
    private onClick(): void {
        let self: this = SelectStartPage.self;
        let contentGroup = q.get({id: self.idContent});

        // get buttons
        let thisBtn = q.get({id: self.id});
        let activeDocumentBtn = q.get({id: 'ActiveDocument'});
        let createNewDocumentBtn = q.get({id: 'CreateNewDocument'});

        try {
            app.activeDocument;

            if(thisBtn.value){
                createNewDocumentBtn.value = false;
                activeDocumentBtn.value = false;

                contentGroup.visible = true;
            }else{
                createNewDocumentBtn.value = true;
                thisBtn.visible = false;
                contentGroup.visible = false;
            }

        } catch (error) {
            createNewDocumentBtn.value = true;
            activeDocumentBtn.value = false;
            thisBtn.value = false;
        }
    }

    public setValue(atchObject: any){
        atchObject[this.id] = q.get({id: this.id});
        atchObject['SelectPage'] = q.get({id: 'SelectStartPage_index_page'});

        atchObject['PaginationMode'] = q.get({classe:'PaginationMode'});
    }

    private attachEvents() {
        let edittext: any = q.get({id: 'SelectStartPage_index_page'});
        edittext.addEventListener ("change", (ev: any): void => {
            let ddl = ev.target,
            pageNum = parseInt(ddl.text),
            lenPagesFromDocument = app.activeDocument.pages.length;

            // validation
            if(pageNum > lenPagesFromDocument || pageNum == 0){
                alert("Select pages not exist: 1/" + lenPagesFromDocument);
                ddl.text = "1";
            }
        });
    };
}
