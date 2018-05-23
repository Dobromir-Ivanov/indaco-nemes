import { IElementPropertiesKey } from "../element/element-interfaces";

export interface IElementProperties extends IElementPropertiesKey{
    applied(): void;
}
