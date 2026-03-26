const modal = document.getElementById('modal');
const showModalBtn = document.getElementById('show-modal');
const closeModalBtn = document.getElementById('close-modal');
const bookmarkForm = document.getElementById('bookmark-form');
const bookmarksContainer = document.getElementById('bookmarks-container');

let bookmarks = [];

// 1. モーダル表示・非表示の制御
showModalBtn.addEventListener('click', () => modal.style.display = 'block');
closeModalBtn.addEventListener('click', () => modal.style.display = 'none');
window.addEventListener('click', (e) => (e.target === modal ? modal.style.display = 'none' : false));

// 2. 表示処理 (Read)[cite: 6]
function buildBookmarks() {
    bookmarksContainer.innerHTML = '';
    bookmarks.forEach((bookmark, index) => {
        const { name, url } = bookmark;
        const item = document.createElement('div');
        item.classList.add('bookmark-item');
        item.innerHTML = `
            <span class="delete-icon" onclick="deleteBookmark(${index})">&times;</span>
            <a href="${url}" target="_blank">${name.toUpperCase()}</a>
        `;
        bookmarksContainer.appendChild(item);
    });
}

// 3. データ取得と初期表示[cite: 6]
function fetchBookmarks() {
    if (localStorage.getItem('bookmarks')) {
        bookmarks = JSON.parse(localStorage.getItem('bookmarks'));
    }
    buildBookmarks();
}

// 4. 追加機能 (Create)[cite: 6]
bookmarkForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('website-name').value;
    const url = document.getElementById('website-url').value;

    const bookmark = { name, url };
    bookmarks.push(bookmark);
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks)); // 保存[cite: 6]
    fetchBookmarks();
    bookmarkForm.reset();
    modal.style.display = 'none';
});

// 5. 削除機能 (Delete)[cite: 6]
function deleteBookmark(index) {
    bookmarks.splice(index, 1);
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    fetchBookmarks();
}

// 実行
fetchBookmarks();