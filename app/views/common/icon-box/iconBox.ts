//@include "./classes/icon.js"
import { Icon } from './classes/icon';
import { IIconBox } from './icon-box-interface';

export class  IconBox implements IIconBox {
    private grantedIcon: any;

    constructor (){

        //this._iconsPatch.grantedNo;
        this.grantedIcon = new Icon('granted_icon', {
            stateOf: GLOBAL_VARIABLES.app_assets__path + "icn-access-no-granted.idrc",
            stateOn: GLOBAL_VARIABLES.app_assets__path + "icn-access-granted.idrc"
        });
    }
    
    updateIcons(isConnect: boolean){
        isConnect = isConnect || false;
        
        // set granted icon
        if(isConnect){
            this.grantedIcon.changeState.to.ON();
        }else{
            this.grantedIcon.changeState.to.OF();
        }
        q.get({id:this.grantedIcon.id}).image = File(this.grantedIcon.state);
    };

    // UI
    render(){
        _.group({orientation:"row", alignChildren:"left", spacing:5}).add([
            _.image({id:this.grantedIcon.id, image:File(this.grantedIcon.state)})
        ])
    }
}; 