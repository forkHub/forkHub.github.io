"use strict";
window.onload = () => {
    let data = loadLocal();
    data = acak(data);
    if (data.length == 0) {
        data = [...dataFile];
        acak(data);
    }
    let src = data.pop();
    let img = document.createElement("img");
    img.src = src;
    document.body.appendChild(img);
    simpan(data);
    console.log(data);
};
function acak(data) {
    const arr = [...data];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}
function simpan(data) {
    window.localStorage.setItem("ha_doa", JSON.stringify(data));
}
function loadLocal() {
    try {
        //load dari storage
        let str = window.localStorage.getItem("ha_doa");
        if (str == null)
            return dataFile;
        let doa = JSON.parse(str);
        return doa;
    }
    catch (e) {
        return dataFile;
    }
}
