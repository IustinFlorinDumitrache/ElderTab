async function checkTabs() {
    const windows = await chrome.windows.getAll({ populate: true, windowTypes: ["normal"] });
    const settings = await chrome.storage.sync.get({ minutes: 60 });
    
    for (const win of windows) {
        const oldTabs = [];
        const freshTabs = [];
        const groups = await chrome.tabGroups.query({ windowId: win.id, title: "old", color: "red" });

        for (const tab of win.tabs) {
            const minutes = Math.round((Date.now() - tab.lastAccessed) / 60000);
            if (!tab.active && minutes >= settings.minutes && !tab.pinned && tab.groupId === -1) {
                oldTabs.push(tab.id);
            }
            if(groups.length && tab.groupId === groups[0].id && minutes < settings.minutes){
                freshTabs.push(tab.id);
            }
        }
        if (oldTabs.length) {
            if (groups.length) {
                await chrome.tabs.group({ groupId: groups[0].id, tabIds: oldTabs });
            } else {
                const groupId = await chrome.tabs.group({
                    tabIds: oldTabs,
                    createProperties: { windowId: win.id }
                });
                await chrome.tabGroups.update(groupId, { title: "old", color: "red" });
            }
        }
        if(freshTabs.length){
            await chrome.tabs.ungroup(freshTabs);
        }
    }
}

async function releaseTab(activeInfo) {
    const tab = await chrome.tabs.get(activeInfo.tabId);
    if (tab.groupId === -1) {
        return;
    }
    const group = await chrome.tabGroups.get(tab.groupId);
    if (group.title === "old" && group.color === "red") {
        await chrome.tabs.ungroup(tab.id);
    }
}

chrome.tabs.onActivated.addListener((activeInfo) => {
    setTimeout(() => releaseTab(activeInfo), 300);
});
chrome.storage.onChanged.addListener(checkTabs);

function start(){
    chrome.alarms.create("check", { periodInMinutes: 1 });
    checkTabs();
}


chrome.runtime.onInstalled.addListener(start);
chrome.runtime.onStartup.addListener(start);
chrome.alarms.onAlarm.addListener(checkTabs);