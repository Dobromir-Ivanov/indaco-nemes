/**
 * CloseWindow(windowID:any)
 * @param windowID
 * @description Close select window
 */
function CloseWindow(windowID) {
    var window = q.get({ id: windowID });
    window.hide();
}
