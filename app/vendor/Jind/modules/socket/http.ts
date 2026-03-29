/*interface IHttpGetOptins extends IAuthenticationPermission {
    page?: string;
    method?: string;
}*/
interface IHttpGetOptins {
    host: string;
    route: string;
    key ?: string;
    method ?: string;
}

var JSON: any = JSON || {};
export class Http {
    private statusCode: number;
    //private permissions: IAuthenticationPermission;
    
    /**
     * Build parameters
     *
     * @param {object} obj
     * @param {string} prefix
    */
    private buildParam(param: any, prefix?: string) {
        let str: any = [];

        for(let p in param){

            if (param.hasOwnProperty(p)) {
                let k = prefix ? prefix + "[" + p + "]" : p, v = param[p];
                str.push((v !== null && typeof v === "object") ? this.buildParam(v, k) : encodeURIComponent(k) + "=" + encodeURIComponent(v));
            }
        }

        return str.join("&");
    }
    
    /**
     * Read response
     *
     * @param {object} conn - Socket connection
     */
    private readResponse(conn: Socket): string {
        
        if(conn.error){
            return JSON.stringify({status: 0});
        }
    
        let reply: string = decodeURIComponent(conn.read());
        //alert(reply);
        let arrOfReply: string [] = reply.split("\r\n\r\n");
        
        let response: any = {
            headers: arrOfReply[0],
            content: arrOfReply[1]
        }
        
        var headers: string = decodeURIComponent(response.headers);
        var headersContent: any[] = response.headers.match( /Content-Length+.+/g );

        if(headersContent){
            let contentLength: string = headersContent[0].match(/\d+/g);
            let length: number = parseInt(contentLength[0]);

            if(length == response.content.length){
                return decodeURIComponent(response.content);
            }else{
                response.content += decodeURIComponent(conn.read((length - parseInt(response.content.length))));
                return response.content;
            }

        }else{
            var readBin = "";
            while(1){
                readBin = decodeURIComponent(conn.read());
                if(readBin.length<=0){break;}    
                else{response.content += readBin;}
            }
            return decodeURIComponent(response.content);
        }
    }
    
    /**
     * Crete headers http
     *
     * @param {options} options - directory, params, host, authentication, 
     */
    private headers(options: any): Socket {
        let conn: Socket = new Socket;
        conn.timeout = 50;
        
    
        let host: string = options.host;
        //let directory: string = options.directory;
        let authentication: string = options.key;
        let method = options.method || "GET";
        let route: string = options.route;
        //let page = directory + options.page;
        
        /*if(options.hasOwnProperty("params")  && options.params != undefined){
            page += "?" + this.buildParam(options.params);
        }*/
    
        conn.open(host + ':80','BINARY');
        //conn.open(host);
        if(!conn.connected){
            //conn.errorConnected = true;
            $.writeln(conn.error);
            throw conn.error;
        }
    
        conn.write(method + ' ' + route + " HTTP/1.1\r\n");
        conn.write('Host: ' + host + "\r\n");
        conn.write('PHP_AUTH_USER: '+ authentication+'\r\n');
        conn.write("\r\n");
    
        return conn;
    }

    /**
     * Download method
     *
     * @param {string} host
     * @param {string} page
     * @param {string} params
    */
    /*download(page: any , params: any, directory: string, callback:() => void){
        
        var conn = new Socket;
        conn.open(this.permissions.host + ':80','binary');

        page = this.permissions.directory+page;

        if(params != undefined)
        page += "?" + buildParam(params);
                    
        conn.write('GET ' + page + " HTTP/1.1\r\n");
        conn.write('Host: ' + this.permissions.host + "\r\n");

        if(this.permissions.authentication){
        conn.write('PHP_AUTH_USER: '+this.permissions.authentication+'\r\n');
        }

        conn.write("\r\n");
        var file = new File(directory); 
        file.encoding = 'BINARY';  
        file.open("w");

        var readBin = conn.read(1024000); 

        var reply= readBin.split("\r\n\r\n");

        readBin = reply[1];
        var length = reply[0].match(/Content-Length+.+/g);
        var lengthObj = length[0].match(/\d+/g);
        lengthObj = parseInt(lengthObj[0]);
        var downloadedByte = readBin.length;

        while (1)  
        {   
        file.write(readBin);  
        readBin = conn.read(1024000);  
        downloadedByte += readBin.length;
        callback(downloadedByte,lengthObj);

        if(readBin.length<=0){break;}                 
        }  
            
        file.write(readBin);
        file.close();
        conn.close();

        callback(downloadedByte,lengthObj);

        return directory;
    }*/

    /**
     * Http get method
     *
     * @param {options} - options (host, page, params ...)
     * @param {callback} - callback response
     * @param {bodyType} - bodyType (json/text)
     */
            
    get(options?: IHttpGetOptins, callback?: (response: any) => void, bodyType?: any){
        options.method = "GET";
        bodyType = bodyType == undefined ? "json" : bodyType;

        
        var conn: Socket = this.headers(options);
        
        try {
            var reply: any;

            /*GLOBAL_FUNCTIONS.speedTest(() => {
                reply = this.readResponse(conn);
            });*/
            var reply: any = this.readResponse(conn);
        } catch (error) {
            $.writeln(error);
        }
        
        let response: any;
        
        conn.close();
        
        switch(bodyType){
            case "text": 
                response = reply;
                break;
            case "json":
                try{
                    response = eval("(" + reply + ")");
                }
                catch(e) {
                    try {
                        let cleanJson = String(reply);
                        let cleanedJson = cleanJson.match(/\{+.+\}/g);
                        response = JSON.parse(cleanedJson[0]);

                    }catch(e){
                        let message: string = `Error is: ${e}\n` + `JSON Response: ${response}\n` + `Response Server: ${reply}\n` + `File error: ${$.fileName}`;
                        alert(message, 'HTTP/Server -> Error.', true);
                        response = {status:0};
                    }
                }
            break;
        }
        
        if(callback != undefined){
            callback(response);
        }

        return response;
    }

    /*setPermissions(permissions: IAuthenticationPermission): void {
        this.permissions = permissions;
    }*/
}