export class ProgressPagination {
    private id: string = 'ProgressPagination';
    private  window: any;
    private body: any;
    private _staticText: any;
    private isShow: boolean;

    constructor(){
        _.window({id: this.id, type: 'palette', title: 'Pagination Engine - Progress Pagination', visible: true}).add([
            _.group({id: 'progress_pagination_body', orientation:'column', alignChildren:'column'}).add([

            ])
        ]);

        this.window = q.get({id: this.id});
        this.body = q.get({id: 'progress_pagination_body'});
    }

    private _createWindow(): void {
        

    }

    show(): void {
        this.addStaticText();
        this.window.show();
        this.isShow = true;
    }

    hide(): void {
        this.isShow = false;
        this.window.hide();
    }

    print(message: string): void {
        if(this.isShow){
            let arrOfstaticTexts: any [] = this.body.children;
            let len: number = arrOfstaticTexts.length;
            this.body.children[len - 1].text = message;
        }else{
            $.writeln('ProgressPagination is NOT posible execute print() in mode hide!');
        }
    }

    private addStaticText(): void {
        // create UI
        let staticText = this.body.add("statictext");
        staticText.multiline = true;
        staticText.preferredSize = {
            height: 20,
            width: 400
        };

        this.window.layout.layout(true);
    }
}