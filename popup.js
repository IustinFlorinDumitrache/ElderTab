const select = document.getElementById("minutes");
async function loadSettings() {
    const settings = await chrome.storage.sync.get({minutes: 60});
    select.value = settings.minutes;
}

select.addEventListener("change",()=>{
    chrome.storage.sync.set({minutes: Number(select.value)});
})

loadSettings();