document.getElementById("registerBtn").onclick = function() {
    // 1. 入力値の取得
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();

    // 2. 基本バリデーション（空チェック・一致チェック）[cite: 4]
    if (!email) {
        alert("Email cannot be blank.");
        return;
    }
    if (!password) {
        alert("Password cannot be blank.");
        return;
    }
    if (password !== confirmPassword) {
        alert("Confirm Password does not match.");
        return;
    }

    // 3. ローカルストレージから既存ユーザーを取得（なければ空配列）
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // 4. Emailの存在チェック（重複確認）[cite: 4]
    const isExist = users.some(user => user.email === email);
    if (isExist) {
        alert("This email is already registered.");
        return;
    }
    // 5. 新規ユーザーの保存[cite: 4]
    users.push({
        email: email,
        password: password
    });

    localStorage.setItem("users", JSON.stringify(users));
    alert("Register Successful!");

    // フォームをクリア
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
    document.getElementById("confirmPassword").value = "";
};
