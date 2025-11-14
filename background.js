// Lắng nghe sự kiện khi người dùng nhấp vào biểu tượng extension
chrome.action.onClicked.addListener((tab) => {
    // Lấy URL đầy đủ của file mcp.html trong extension
    const extensionURL = chrome.runtime.getURL('task-importer.html');

    // Ra lệnh cho Chrome tạo một tab mới với URL đó
    chrome.tabs.create({ url: extensionURL });
});