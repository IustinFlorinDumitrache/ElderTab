# ElderTab

It' s a chrome extension that moves tabs you haven't used in a while into a red group called "old".

![ElderTab working](screenshot.png)

## Features 

-Group inactive tabs automatically
-Lets you choose the time, from 1 minute to 1 week or set your own custom time
-Ungroups a tab from the group after you reopen it 
-Leaves pinned tabs and your own tab groups alone 

## Installation

1. Download or clone this repository.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the project folder.

## Chrome Web Store

It just got published on the official Chrome Web Store!!! 
![Check it Out!](https://chromewebstore.google.com/detail/eldertab-old-tab-highligh/hmmfbkokdefenohkbmncjkgdicmmbohn)

Requires Chrome 121 or newer.

## How it works

A background service worker checks all tabs once a minute using `chrome.alarms`.
It compares each tab's `lastAccessed` time with the chosen limit, then groups or
ungroups tabs with the `tabs` and `tabGroups` APIs.

## Permissions

| Permission | Why it's needed |
|---|---|
| `tabGroups` | Find, name and color the "old" group |
| `alarms` | Check tabs once a minute |
| `storage` | Save the chosen time limit |

ElderTab doesn't read page content or collect any data.

## Note

Chrome may save tab groups to your bookmarks bar. You can remove them from there at any time.