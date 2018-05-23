//@include './core/classes/ui-query.js'
//@include './core/classes/ui-indesign.js'
import { Query } from './core/classes/ui-query';
import { UiIndesign } from './core/classes/ui-indesign';
import { IUiQuery } from './core/interfaces/ui-query-interface';

export let UI  = UiIndesign(Query);
export let UiQuery: IUiQuery = Query;