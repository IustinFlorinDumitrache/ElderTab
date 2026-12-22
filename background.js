async function checkTabs() {
    const tabs = await chrome.tabs.query({});
    const oldTabs = [];
    for(const tab of tabs){
        const minutes = Math.round((Date.now() - tab.lastAccessed) / 60000);
        if(!tab.active && minutes >= 60){
            oldTabs.push(tab.id);
        }
    }
    console.log(oldTabs);

}

checkTabs();