# 🗑️ Reddit Bulk Deleter Extension

An efficient, **No-API-Key-Required** Chrome extension to bulk delete your Reddit history (comments and posts).

Designed mainly for users who want to wipe their history without creating developer accounts or dealing with complex scripts. It works by automating actions using your active browser session.

![Icon](icon128.png)

## 🌟 Features

*   **No API Keys Needed**: Works directly with your logged-in session.
*   **Bulk Deletion**: Deletes items in batches of 50.
*   **Safety Delays**: Adds a randomized 2-second delay between deletions to prevent rate-limiting or shadowbans.
*   **Dark Mode UI**: Clean interface that matches Reddit's aesthetic.
*   **Live Logs**: See exactly what is being deleted in real-time.

## 🚀 Installation

Since this is a powerful power-user tool, it is not listed on the Chrome Web Store. You can install it manually in developer mode:

1.  **Clone or Download** this repository to a folder on your computer.
    ```bash
    git clone https://github.com/tnr1337/bulkreddit.git
    ```
2.  Open Chrome and navigate to `chrome://extensions`.
3.  Enable **Developer mode** (toggle in the top right corner).
4.  Click **Load unpacked** (top left).
5.  Select the folder where you downloaded/cloned this repository.

## 📖 How to Use

1.  **Login to Reddit** on [www.reddit.com](https://www.reddit.com) in the same browser.
2.  Click the **Red Trash Can** icon in your browser toolbar.
3.  Wait for the status to turn green: `✅ Logged in as: u/YourUsername`.
4.  Choose an action:
    *   **Delete 50 Comments**: Fetches your latest 50 comments and removes them.
    *   **Delete 50 Posts**: Fetches your latest 50 submissions and removes them.
5.  Watch the log window for progress.
6.  *Repeat as necessary until your history is clean.*

## ⚠️ Disclaimer

**This tool permanently deletes data.** Once a comment or post is deleted, it cannot be recovered. Use with caution.
The developer is not responsible for any data loss or account restrictions resulting from the use of this tool.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
