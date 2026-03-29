const chai = require('chai');
const expect = chai.expect;
const assert = chai.assert;

const sinon = require('sinon');
var sinonChai = require("sinon-chai");
chai.should();
chai.use(sinonChai);


const {DataService} = require("../app/services/data/dataService");
const {Jind} = require ("../app/vendor/Jind/core.js");
const http = Jind.Http;



describe('Data service', () => {
    let httpGetRequest;
    let authConfig = {
        key: "ATEAzv8BLADT_6tWSkxOzi_NK4nPTFGyMtRRKkvMyUzJLKmMT0ksSQWKmJpamBuYGxtY1gIA:",
        host: "192.168.1.7", 
        directory: "/efesto/api/"
    }


    beforeEach(()=>{
        httpGetRequest = sinon.stub(http, 'get');
    });
    afterEach(()=>{
        httpGetRequest.restore();
    })

    describe('connectToServer', () => {
        it('expect http make a GET request', () => {
            const dataService = new DataService(http, {});

            dataService.connectToServer();
            expect(httpGetRequest).to.have.been.calledOnce;
        });

        it('expect http make a GET request to /connect/server', () => {
    
            const dataService = new DataService(http, {});
            dataService.connectToServer();
            
            let response =  httpGetRequest.firstCall.args[0];
            let directory = response.route.replace(undefined, '');
            
            expect(directory).to.be.equal('/connect/server');
        });

        it('expect http make a GET request return status respons {status: true}', () => {

            const dataService = new DataService(http, authConfig);
            httpGetRequest.returns({status: true});

            dataService.connectToServer();

            let responsOfServer = httpGetRequest.firstCall.returnValue;
            
            expect(responsOfServer).to.deep.equal({status: true});

        });

        it('return boolean', () => {
    
            const dataService = new DataService(http, {});
            let response =  dataService.connectToServer();
            assert.isBoolean(response);
        });
    });

    describe('getUserProjects', () => {

        it('expect http make a GET request', () => {
            const dataService = new DataService(http, {});

            dataService.getUserProjects();
            expect(httpGetRequest).to.have.been.calledOnce;
        });

        it('expect http make a GET request to /nemes/get_projects', () => {
    
            const dataService = new DataService(http, {});
            dataService.getUserProjects();
            
            let response =  httpGetRequest.firstCall.args[0];
            let directory = response.route.replace(undefined, '');

            expect(directory).to.be.equal('/nemes/get_projects');
        });

        it('expect http make a GET request return array of user', () => {

            const dataService = new DataService(http, authConfig);
            let user = {    
                id: 1,
                name: '',
                created_at: '',
                linked_file: ''
            }
            httpGetRequest.returns([user])

            dataService.getUserProjects();

            let responsOfServer = httpGetRequest.firstCall.returnValue;
            
            expect(responsOfServer[0]).to.equal(user);

        });

        it('return array', () => {
    
            const dataService = new DataService(http, {});
            let response =  dataService.getUserProjects();
            expect(response).to.be.an.instanceof(Array);
        });
   
    });

    describe('getSelectLayout', () => {

        it('expect http make a GET request', () => {
            const dataService = new DataService(http, {});

            dataService.getSelectLayout(1);
            expect(httpGetRequest).to.have.been.calledOnce;
        });

        it('expect http make a GET request to /nemes/create_json_indesign/?id=...', () => {
    
            const dataService = new DataService(http, {});
            dataService.getSelectLayout(1);
            
            let response =  httpGetRequest.firstCall.args[0];
            let directory = response.route.replace(undefined, '');

            expect(directory).to.be.equal('/nemes/create_json_indesign/?id=1');
        });

        it('expect empty ID value to throw', () => {

            const dataService = new DataService(http, authConfig);

            expect(()=>{dataService.getSelectLayout()}).to.throw;
        });

        /*it('return array', () => {
    
            const dataService = new DataService(http, {});
            let response =  dataService.getSelectProject(1);
            expect(response).to.be.an.instanceof(Array);
        });*/
   
    });
});