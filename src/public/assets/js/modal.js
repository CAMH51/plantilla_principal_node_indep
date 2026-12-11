export function modal(idModdal,callback){
    const dialogEl = document.getElementById(idModdal);

    if (dialogEl) {
        dialogEl.addEventListener('close',  callback);
        dialogEl.addEventListener('hidden.bs.dialog',  callback);
    }
}