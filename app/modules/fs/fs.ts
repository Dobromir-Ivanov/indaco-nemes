export class FS {
    static write (file: File, data: any) :void {
        data = data || "";

        try {
            file.open("w");

            // control for empty data
            if(typeof data == 'object'){
                file.write(JSON.stringify(data));
                
            }else{
                alert("Imposible write this data!" );
                return;
            }
            
            file.close();
            
        } catch (error) {
            throw error;
        }
    }

    static readJSON (file: File): any {
        let data = undefined;

        try {
            // control exists file
            if(file.exists){
                file.open("r");
                data = eval('(' + file.read() + ')'); // JSON.parse(file.read());
                file.close();
            }else {
                $.writeln("File -> " + file + " NOT exists!");
            }

            return data;

        } catch (error) {
            throw error;
        }
    }

    static readXML (file: File): XML {
        let data = undefined;
        let XmlContents: XML;

        try {
            // control exists file
            if(file.exists){
                file.encoding = "UTF-8";
                file.open( "r" );
                data = file.read();
                XmlContents = new XML( data );
                file.close();
            }else {
                $.writeln("File -> " + file + " NOT exists!");
            }
        } catch (error) {
            throw error;
        }


        return XmlContents;
    }
}