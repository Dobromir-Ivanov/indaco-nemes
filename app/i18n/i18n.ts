//@include "./../modules/fs/fs.js"
import { FS } from './../modules/fs/fs';
export class I18n {
    private queryPath: string;
    private local: string;
    private dictionary: Object & any;

    constructor(){}

    __(frase: string): string {
        let translite: string;

        const regex = /\w+/gm;
        let matchLabel: RegExpMatchArray = frase.toLowerCase().match(regex);
        let label: string = matchLabel.join('_');

        if(this.dictionary.hasOwnProperty(label)){
            translite = this.dictionary[label];
        }else{
            $.writeln(`Not exist translite on the frase ->${frase}`);
            this.dictionary[label] = frase;
            $.writeln(`Write empty frase from translite file!`);
            FS.write(File(this.queryPath), this.dictionary);         
            translite = frase;
        }
        
        return translite;
    }

    configure(config: any): void {};

    setLocale(local: string): void {
        this.local = local;
        this.queryPath = GLOBAL_VARIABLES.app_base_path + `/app/i18n/locales/${local}.json`;
        this.getDictionary.call(this, local);
    };

    private getDictionary(local: string): any {
        let file: File = File(this.queryPath);
        
        // create new translite file
        if(!file.exists){
            $.writeln('Not exist translite file.');
            $.writeln(`Create file: ${ this.queryPath }`);

            file = new File(this.queryPath);
            FS.write(file, {});
        }

        try {
            this.dictionary = FS.readJSON(file);
        } catch (error) {
            $.writeln(error);
        }

    }
}
