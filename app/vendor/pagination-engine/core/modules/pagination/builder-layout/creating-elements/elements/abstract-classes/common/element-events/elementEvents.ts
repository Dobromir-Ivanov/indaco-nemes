// Events Modules
//@include './events/all-element-events.js'
import * as EventModule from './events/all-element-events';

//TEST@include '../../../../properties-elements/all-properties.js'
import * as PropertiesManeger from '../../../../properties-elements/all-properties'

export function GetAllElementEvents(): IElementEvent[]{
    let allElementEvents: IElementEvent[] = [
        new EventModule.ConcatOnNextPage(PropertiesManeger),
        new EventModule.MoveToNextPage()
    ]

    return allElementEvents;
}