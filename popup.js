const select = document.getElementById("minutes");
const custom = document.getElementById("custom");
async function loadSettings() {
    const settings = await chrome.storage.sync.get({minutes: 60});
    select.value = settings.minutes;
    if(select.value === ""){
        select.value = "custom";
        custom.hidden = false;
        custom.value = settings.minutes;
    }
}

select.addEventListener("change",()=>{
    if(select.value === "custom"){
        custom.hidden = false;
    }else{
    custom.hidden = true;
    chrome.storage.sync.set({minutes: Number(select.value)});
    }
});

custom.addEventListener("change", () => {
    const value = Number(custom.value);
    if (value >= 1) {
        chrome.storage.sync.set({ minutes: value });
    }
});


loadSettings();