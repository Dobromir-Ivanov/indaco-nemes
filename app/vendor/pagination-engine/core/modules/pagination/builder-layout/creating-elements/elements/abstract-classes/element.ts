import { Notifier } from './../../../../../../../../../services/notifier';
// GetAllElementEvents
//@include './common/element-events/elementEvents.js'
import {GetAllElementEvents} from './common/element-events/elementEvents'

//ElementProperties
//TEST@include './common/properties-keys/all-element-properties.js'
//import * as ElementProperties from './common/properties-keys/all-element-properties';
import { IElement} from '../../../../interfaces/element/element-interfaces';
import { IPropertiesManeger } from '../../../../interfaces/properties-maneger/properties-maneger-interface';
import { IElementProperties } from '../../../../interfaces/element-properties/element-properties-interface';

export abstract class Element implements IElement {
    public page: Page;
    public properties: any;    
    public rotationAngle: number = null;
    public rootDocument: Document = PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document;
    public PropertiesManeger: any;
    

    constructor(properties: any, page: Page, propertiesManeger: any){
        this.page = page;
        this.PropertiesManeger = propertiesManeger;
        this.properties = properties;
        
        try {
            this.basePropertiesProcessing.call(this);
        } catch (error) {
            Notifier.error(`
                Error from basePropertiesProcessing()\n
                ${error}\n
                File:${$.fileName}`);
        }
    }

    /**
     * @description This method is used to create Indesign element
     * @description (IT)Questo metodo serve per creare indesign elemento
     */
    //abstract createIndesignElemen(...PropertiesElements: <T>): void;

    //.......... Public Methods ...........
    //^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

    /**
     * @name attachElementEvents
     * @class Element
     * @method attachElementEvents(element: TextFrame, properties: IExternalElementProperties): void
     */
    public attachElementEvents(element: TextFrame, properties: IExternalElementProperties): void { // TODO: Create anather method for create element events
        
        // get exist events
        let allExistEvents: IElementEvent[] = GetAllElementEvents();

        // get external element events
        for (let index = 0; index < properties.events.length; index++) {
            const externalElementEvents: IExternalElementEvent = properties.events[index];
            let eventIsAtach: boolean = false;

            for (let i = 0; i < allExistEvents.length; i++) {
                const event: IElementEvent = allExistEvents[i];

                // attach event to element
                if(event.isMatch(externalElementEvents.type)){
                    event.attach(element, externalElementEvents.properties);
                    eventIsAtach = true;
                }
            }

            if(!eventIsAtach){
                $.writeln(`Element event: ${ externalElementEvents.type } not exsist from events!`);
            }
        }
    }
    
    /**
     * applyPositionAndSaveLastElement
     * @description apply position on the element and save to PAGINATION_ENGINE_GLOBAL_VARIABLES.lastItem
     */
    public applyPositionAndSaveLastElement(content: TextFrame | any, elementProperties?: any): void {
        let lastElement: TextFrame | Rectangle = this.applyPosition(content, elementProperties);
        PAGINATION_ENGINE_GLOBAL_VARIABLES.lastItem = lastElement;
    }

    //.......... Private Methods ...........
    //^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
    private basePropertiesProcessing(): Object {
        let properties: any = this.properties;
        /**
        * @description Imlement Behavioral Disign Patterns (Chain of Resp.)
        * 
        * Sett base properties for all types
        * **********************************
        * - link
        * - newPage
        * - fillColor
        * - bordersTypes
        * - rotationAngle
        * - appliedMasterPage
        */

        // add new page
        //let propertiesNewPage: ElementProperties.PNewPage = new ElementProperties.PNewPage(this.page);
        let propertiesNewPage = new this.PropertiesManeger.PropertiesNewPage(this.page);
        if(propertiesNewPage.isMatch(properties)){
            this.page = propertiesNewPage.createNewPageAndResetLastItem();
        }

        let elementPropertiesKeys: IElementProperties[] = [
            //new ElementProperties.PLink(this.page),
            new this.PropertiesManeger.PropertiesLink(this.page),

            //new ElementProperties.PFillColor(),
            new this.PropertiesManeger.PropertiesFillColor(),

            //new ElementProperties.PBordersTypes(),
            new this.PropertiesManeger.PropertiesBordersTypes(),

            //new ElementProperties.PAppliedMasterPage(this.page)
            new this.PropertiesManeger.PropertiesAppliedMasterPage(this.page)
        ];

        for (let i = 0; i < elementPropertiesKeys.length; i++) {
            const elementProperties: IElementProperties = elementPropertiesKeys[i];
            if(elementProperties.isMatch(properties)){
                elementProperties.applied();
            }
        }

        // rotationAngle
        if(properties.hasOwnProperty('rotationAngle')){
            this.rotationAngle = properties.rotationAngle;
            delete properties.rotationAngle;
        }
        
        return properties;
    }

    private moveToNewPage(element: any) {
        let docPref: DocumentPreference = this.rootDocument.documentPreferences;  //PAGINATION_ENGINE_GLOBAL_VARIABLES.root_document.documentPreferences;
        let pw: any = docPref.pageWidth;
        element.move([0,0] , [pw, 0]);
    }
        /**
     * @name applyPosition
     * @class Element
     * @method applyPosition(content: TextFrame | any, elementProperties?: any): void
     */
    private applyPosition(content: TextFrame | any, elementProperties?: any): TextFrame | Rectangle {

        // to deal element position from pege side
        if(!!elementProperties && this.page.parent.constructor.name == Spread.name){
            let pw: any = this.page.parent.parent.documentPreferences.pageWidth;
            let goToX: any = elementProperties.geometricBounds[0];
            let goToY: any = elementProperties.geometricBounds[1];
            let coordX: any = [goToY, goToX];
            let margin: any = this.page.marginPreferences.top;

            if(this.page.side == PageSideOptions.LEFT_HAND){
                content.move(coordX);
            }

            if(this.page.side == PageSideOptions.RIGHT_HAND){

                if(content.parentPage.side ==  PageSideOptions.LEFT_HAND){
                    content.move([goToY  + pw, goToX]); // content.move([goToY  + pw, goToX]);  // 20 mm
                }else{
                    content.move(coordX);
                }
            }
        }

        if(!elementProperties && this.page.parent.constructor.name == Spread.name){
            let pw: any = this.page.parent.parent.documentPreferences.pageWidth;
            let goToX: any = content.geometricBounds[0];
            let goToY: any = content.geometricBounds[1];
            let coordX: any = [goToY, goToX];
            let margin: any = this.page.marginPreferences.top;

            if(this.page.side == PageSideOptions.LEFT_HAND){
                content.move(coordX);
            }

            if(this.page.side == PageSideOptions.RIGHT_HAND){

                if(content.parentPage.side ==  PageSideOptions.LEFT_HAND){
                    content.move([goToY  + pw, goToX]); // content.move([goToY  + pw, goToX]);  // 20 mm
                }else{
                    content.move(coordX);
                }
            }
        }

        //this.page.side == PageSideOptions.LEFT_HAND
        if(this.page.parent.constructor.name == MasterSpread.name && this.page.side == PageSideOptions.RIGHT_HAND){
            this.moveToNewPage(content);
        }

        return content;
    }
}