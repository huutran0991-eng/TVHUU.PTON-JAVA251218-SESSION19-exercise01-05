// 初期データ
const initialCourses = [
    { id: 1, content: 'Learn Javascript Session 01', dueDate: '2023-04-17', status: 'Pending', assignedTo: 'Anh Bách' },
    { id: 2, content: 'Learn Javascript Session 2', dueDate: '2023-04-17', status: 'Pending', assignedTo: 'Lâm th' },
    { id: 3, content: 'Learn CSS Session 1', dueDate: '2023-04-17', status: 'Pending', assignedTo: 'Hiếu Ci ớt ớt' }
];

// ローカルストレージから取得、なければ初期データを使用
let tasks = JSON.parse(localStorage.getItem("tasks")) || initialCourses;

const taskForm = document.getElementById("taskForm");
const taskTableBody = document.getElementById("taskTableBody");

// 1. Read: テーブル描画
function renderTasks() {
    taskTableBody.innerHTML = "";
    tasks.forEach((task, index) => {
        taskTableBody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${task.content}</td>
                <td>${task.dueDate}</td>
                <td>${task.status}</td>
                <td>${task.assignedTo}</td>
                <td>
                    <button class="btn-edit" onclick="editTask(${task.id})">Sửa</button>
                    <button class="btn-delete" onclick="deleteTask(${task.id})">Xóa</button>
                </td>
            </tr>
        `;
    });
    localStorage.setItem("tasks", JSON.stringify(tasks)); // 状態を保存
}

// 2. Create & Update
taskForm.onsubmit = (e) => {
    e.preventDefault();
    const id = document.getElementById("taskId").value;
    const newTask = {
        id: id ? parseInt(id) : Date.now(),
        content: document.getElementById("content").value,
        dueDate: document.getElementById("dueDate").value,
        status: document.getElementById("status").value,
        assignedTo: document.getElementById("assignedTo").value
    };

    if (id) {
        // Update: 既存タスクを編集
        tasks = tasks.map(t => t.id === newTask.id ? newTask : t);
        document.getElementById("taskId").value = "";
    } else {
        // Create: 新規追加
        tasks.push(newTask);
    }

    taskForm.reset();
    renderTasks();
};

// 3. Delete: 削除機能
window.deleteTask = (id) => {
    if(confirm("本当に削除しますか？")) {
        tasks = tasks.filter(t => t.id !== id);
        renderTasks();
    }
};

// 4. Edit: 編集モード（フォームに値をセット）
window.editTask = (id) => {
    const task = tasks.find(t => t.id === id);
    document.getElementById("taskId").value = task.id;
    document.getElementById("content").value = task.content;
    document.getElementById("dueDate").value = task.dueDate;
    document.getElementById("status").value = task.status;
    document.getElementById("assignedTo").value = task.assignedTo;
};

renderTasks();