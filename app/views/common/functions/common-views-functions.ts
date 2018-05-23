/**
 * CloseWindow(windowID:any)
 * @param windowID 
 * @description Close select window
 */
function CloseWindow(windowID: string) {
    let window = q.get({id: windowID});
    window.hide();
}

