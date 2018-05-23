import { IElementProperties } from '../../../../interfaces/element-properties/element-properties-interface';

export class PropertiesBordersTypes implements IElementProperties {
    private properties: IExternalElementProperties | any;
    private readonly typeRoundAngle: string = 'roundAngle';

    isMatch(properties: IExternalElementProperties): boolean {
        let respons: boolean = false;
        if(properties.hasOwnProperty('bordersTypes') && !!properties.bordersTypes){
            respons = true;
            this.properties = properties;
        }

        return respons;
    }

    applied(): void {

        // apply borders type
        if(this.properties.bordersTypes.type == this.typeRoundAngle){
           this.applyBordersType();
        }

        // apply border radius value
        this.applyBorderRadiusValue();
    }

    private applyBordersType() {
        this.properties.topLeftCornerOption = CornerOptions.ROUNDED_CORNER;
        this.properties.topRightCornerOption = CornerOptions.ROUNDED_CORNER;
        this.properties.bottomLeftCornerOption = CornerOptions.ROUNDED_CORNER;
        this.properties.bottomRightCornerOption = CornerOptions.ROUNDED_CORNER;
    }

    private applyBorderRadiusValue(): void {
        let value: number = this.properties.bordersTypes.value;

        this.properties.topLeftCornerRadius = value;
        this.properties.topRightCornerRadius = value;
        this.properties.bottomRightCornerRadius = value;
        this.properties.bottomLeftCornerRadius = value;

        delete this.properties.bordersTypes;
    }
}
