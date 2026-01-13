document.addEventListener('DOMContentLoaded', async () => {
    const btnComments = document.getElementById('btn-comments');
    const btnPosts = document.getElementById('btn-posts');
    const statusBox = document.getElementById('user-status');
    const logOutput = document.getElementById('log-output');

    let modhash = '';
    let username = '';

    // --- Logger ---
    function log(msg, type = 'info') {
        const div = document.createElement('div');
        div.className = `log-entry ${type}`;
        div.textContent = `[${new Date().toLocaleTimeString()}] ${msg}`;
        logOutput.appendChild(div);
        logOutput.scrollTop = logOutput.scrollHeight;
    }

    // --- Helper for Reddit API calls ---
    async function fetchReddit(url, options = {}) {
        // Ensure we are sending credentials (cookies)
        options.credentials = 'include';
        try {
            const response = await fetch(url, options);
            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }
            return await response.json();
        } catch (err) {
            log(`Network error: ${err.message}`, 'error');
            throw err;
        }
    }

    // --- POST Request form-data helper ---
    async function postReddit(url, bodyData) {
        const formData = new URLSearchParams();
        for (const key in bodyData) {
            formData.append(key, bodyData[key]);
        }

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: formData
        });
        
        if (!response.ok) {
             throw new Error(`Delete failed: ${response.status}`);
        }
        return await response.json();
    }

    // --- Initialization: Get User Info & Modhash ---
    async function init() {
        try {
            log('Checking login status...');
            // Need to call a generic page to get metadata, but the most reliable way 
            // for the extension context to get 'modhash' is checking me.json
            const data = await fetchReddit('https://www.reddit.com/api/me.json');
            
            if (!data || !data.data || !data.data.modhash) {
                statusBox.textContent = '❌ Not logged in. Please log in to Reddit.';
                statusBox.style.color = '#ff585b';
                return;
            }

            modhash = data.data.modhash;
            username = data.data.name;

            statusBox.textContent = `✅ Logged in as: u/${username}`;
            statusBox.style.color = '#4bce97';
            
            btnComments.disabled = false;
            btnPosts.disabled = false;
        } catch (e) {
            statusBox.textContent = '❌ Error checking login. Are you on https://www.reddit.com?';
            log(e.message, 'error');
        }
    }

    // --- Deletion Logic ---
    async function deleteItems(kind) {
        // kind is 'comments' or 'submitted' (for posts)
        const typeLabel = kind === 'comments' ? 'Comments' : 'Posts';
        
        // Disable buttons
        btnComments.disabled = true;
        btnPosts.disabled = true;

        try {
            log(`Fetching last 50 ${typeLabel}...`);
            // Fetch list
            const url = `https://www.reddit.com/user/${username}/${kind}.json?limit=50`;
            const listData = await fetchReddit(url);
            
            const children = listData.data?.children || [];

            if (children.length === 0) {
                log(`No more ${typeLabel} found to delete.`, 'success');
                alert('All done! No items found.');
                return;
            }

            log(`Found ${children.length} items. Starting deletion...`);

            let deletedCount = 0;
            for (const item of children) {
                const id = item.data.name; // e.g., t1_xyz or t3_abc
                
                try {
                    await postReddit('https://www.reddit.com/api/del', {
                        id: id,
                        uh: modhash,
                        renderstyle: 'html'
                    });
                    
                    deletedCount++;
                    log(`Deleted (${deletedCount}/${children.length}): ${id}`, 'success');
                } catch (delErr) {
                    log(`Failed to delete ${id}: ${delErr.message}`, 'error');
                }

                // Sleep 2 seconds to be safe
                await new Promise(r => setTimeout(r, 2000));
            }
            
            log(`Batch complete. Deleted ${deletedCount} items.`, 'success');

        } catch (err) {
            log(`Process failed: ${err.message}`, 'error');
        } finally {
            // Re-enable
            btnComments.disabled = false;
            btnPosts.disabled = false;
        }
    }

    btnComments.addEventListener('click', () => deleteItems('comments'));
    btnPosts.addEventListener('click', () => deleteItems('submitted'));

    // Start
    init();
});
