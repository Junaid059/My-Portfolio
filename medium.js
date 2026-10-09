/* =============================================
   MEDIUM RSS AUTO-SYNC
   Publish on Medium → portfolio updates itself.
   ============================================= */

// Medium handle for RSS auto-sync
const MEDIUM_HANDLE = '@junaidkhalid2001';

(function loadMediumPosts() {
    const listEl = document.getElementById('articleList');
    const loadingEl = document.getElementById('articleLoading');
    const emptyEl = document.getElementById('articleEmpty');
    const footEl = document.getElementById('articleFoot');

    if (!listEl) return;

    const handle = MEDIUM_HANDLE.startsWith('@') ? MEDIUM_HANDLE : '@' + MEDIUM_HANDLE;
    const rssUrl = encodeURIComponent(`https://medium.com/feed/${handle}`);
    const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${rssUrl}`;

    fetch(apiUrl)
        .then(r => r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status)))
        .then(data => {
            if (data.status !== 'ok' || !Array.isArray(data.items) || data.items.length === 0) {
                throw new Error('No posts');
            }
            renderPosts(data.items.slice(0, 6));
        })
        .catch(() => showEmpty());

    function renderPosts(items) {
        listEl.innerHTML = items.map(item => {
            const date = new Date(item.pubDate);
            const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
            const cats = (item.categories || []).slice(0, 2).join(' · ');
            const tag = cats || 'Article';
            const excerpt = stripAndTruncate(item.description, 160);

            return `
                <li>
                    <a class="article-card article-live" href="${escapeAttr(item.link)}" target="_blank" rel="noopener">
                        <div class="article-meta">
                            <span class="article-tag">${escapeHtml(tag)}</span>
                            <span class="article-date">${dateStr}</span>
                        </div>
                        <h3>${escapeHtml(item.title)}</h3>
                        <p>${escapeHtml(excerpt)}</p>
                        <span class="article-arrow" aria-hidden="true">Read on Medium ↗</span>
                    </a>
                </li>
            `;
        }).join('');

        loadingEl.hidden = true;
        listEl.hidden = false;
        footEl.hidden = false;
    }

    function showEmpty() {
        loadingEl.hidden = true;
        emptyEl.hidden = false;
    }

    function stripAndTruncate(html, max) {
        const tmp = document.createElement('div');
        tmp.innerHTML = html || '';
        let text = (tmp.textContent || '').trim().replace(/\s+/g, ' ');
        if (text.length > max) text = text.slice(0, max).trimEnd() + '…';
        return text;
    }

    function escapeHtml(s) {
        return String(s).replace(/[&<>"']/g, c => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        })[c]);
    }
    function escapeAttr(s) { return escapeHtml(s); }
})();
