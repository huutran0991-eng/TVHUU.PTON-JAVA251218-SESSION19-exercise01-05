const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const pendingNum = document.getElementById("pendingTasks");
const clearBtn = document.getElementById("clearAll");

// 1. Read: ページ読み込み時にデータを表示
showTasks();

// 2. Create: タスクの追加[cite: 5]
addBtn.onclick = () => {
    let userData = input.value.trim();
    if (userData !== "") {
        let getLocalStorage = localStorage.getItem("New Todo");
        let listArr = getLocalStorage === null ? [] : JSON.parse(getLocalStorage);
        
        listArr.push(userData);
        localStorage.setItem("New Todo", JSON.stringify(listArr)); // 保存[cite: 5]
        input.value = "";
        showTasks();
    }
};

// 3. Read & Update/Deleteの表示処理[cite: 5]
function showTasks() {
    let getLocalStorage = localStorage.getItem("New Todo");
    let listArr = getLocalStorage === null ? [] : JSON.parse(getLocalStorage);
    
    pendingNum.textContent = listArr.length;
    let newLiTag = "";
    listArr.forEach((element, index) => {
        newLiTag += `<li>${element} <button class="delete-btn" onclick="deleteTask(${index})">🗑</button></li>`;
    });
    todoList.innerHTML = newLiTag;
}

// 4. Delete: タスクの削除[cite: 5]
function deleteTask(index) {
    let getLocalStorage = localStorage.getItem("New Todo");
    let listArr = JSON.parse(getLocalStorage);
    listArr.splice(index, 1);
    localStorage.setItem("New Todo", JSON.stringify(listArr));
    showTasks();
}

// 5. Clear All: 全削除[cite: 5]
clearBtn.onclick = () => {
    localStorage.removeItem("New Todo");
    showTasks();
};