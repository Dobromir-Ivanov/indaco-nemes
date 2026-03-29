"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var JSON = JSON || {};
var Http = /** @class */ (function () {
    function Http() {
    }
    //private permissions: IAuthenticationPermission;
    /**
     * Build parameters
     *
     * @param {object} obj
     * @param {string} prefix
    */
    Http.prototype.buildParam = function (param, prefix) {
        var str = [];
        for (var p in param) {
            if (param.hasOwnProperty(p)) {
                var k = prefix ? prefix + "[" + p + "]" : p, v = param[p];
                str.push((v !== null && typeof v === "object") ? this.buildParam(v, k) : encodeURIComponent(k) + "=" + encodeURIComponent(v));
            }
        }
        return str.join("&");
    };
    /**
     * Read response
     *
     * @param {object} conn - Socket connection
     */
    Http.prototype.readResponse = function (conn) {
        if (conn.error) {
            return JSON.stringify({ status: 0 });
        }
        var reply = decodeURIComponent(conn.read());
        //alert(reply);
        var arrOfReply = reply.split("\r\n\r\n");
        var response = {
            headers: arrOfReply[0],
            content: arrOfReply[1]
        };
        var headers = decodeURIComponent(response.headers);
        var headersContent = response.headers.match(/Content-Length+.+/g);
        if (headersContent) {
            var contentLength = headersContent[0].match(/\d+/g);
            var length = parseInt(contentLength[0]);
            if (length == response.content.length) {
                return decodeURIComponent(response.content);
            }
            else {
                response.content += decodeURIComponent(conn.read((length - parseInt(response.content.length))));
                return response.content;
            }
        }
        else {
            var readBin = "";
            while (1) {
                readBin = decodeURIComponent(conn.read());
                if (readBin.length <= 0) {
                    break;
                }
                else {
                    response.content += readBin;
                }
            }
            return decodeURIComponent(response.content);
        }
    };
    /**
     * Crete headers http
     *
     * @param {options} options - directory, params, host, authentication,
     */
    Http.prototype.headers = function (options) {
        var conn = new Socket;
        conn.timeout = 50;
        var host = options.host;
        //let directory: string = options.directory;
        var authentication = options.key;
        var method = options.method || "GET";
        var route = options.route;
        //let page = directory + options.page;
        /*if(options.hasOwnProperty("params")  && options.params != undefined){
            page += "?" + this.buildParam(options.params);
        }*/
        conn.open(host + ':80', 'BINARY');
        //conn.open(host);
        if (!conn.connected) {
            //conn.errorConnected = true;
            $.writeln(conn.error);
            throw conn.error;
        }
        conn.write(method + ' ' + route + " HTTP/1.1\r\n");
        conn.write('Host: ' + host + "\r\n");
        conn.write('PHP_AUTH_USER: ' + authentication + '\r\n');
        conn.write("\r\n");
        return conn;
    };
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
    Http.prototype.get = function (options, callback, bodyType) {
        options.method = "GET";
        bodyType = bodyType == undefined ? "json" : bodyType;
        var conn = this.headers(options);
        try {
            var reply;
            /*GLOBAL_FUNCTIONS.speedTest(() => {
                reply = this.readResponse(conn);
            });*/
            var reply = this.readResponse(conn);
        }
        catch (error) {
            $.writeln(error);
        }
        var response;
        conn.close();
        switch (bodyType) {
            case "text":
                response = reply;
                break;
            case "json":
                try {
                    response = eval("(" + reply + ")");
                }
                catch (e) {
                    try {
                        var cleanJson = String(reply);
                        var cleanedJson = cleanJson.match(/\{+.+\}/g);
                        response = JSON.parse(cleanedJson[0]);
                    }
                    catch (e) {
                        var message = "Error is: " + e + "\n" + ("JSON Response: " + response + "\n") + ("Response Server: " + reply + "\n") + ("File error: " + $.fileName);
                        alert(message, 'HTTP/Server -> Error.', true);
                        response = { status: 0 };
                    }
                }
                break;
        }
        if (callback != undefined) {
            callback(response);
        }
        return response;
    };
    return Http;
}());
exports.Http = Http;
