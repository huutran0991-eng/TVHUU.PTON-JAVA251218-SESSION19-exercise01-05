const emailInput = document.getElementById("loginEmail");
const passwordInput = document.getElementById("loginPassword");
const toggleBtn = document.getElementById("togglePassword");
const loginBtn = document.getElementById("loginBtn");
const rememberMe = document.getElementById("rememberMe");

// 1. パスワードの表示/非表示切り替え
toggleBtn.onclick = () => {
    const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);
    toggleBtn.textContent = type === "password" ? "👁️" : "🙈";
};

// 2. ログイン処理
loginBtn.onclick = () => {
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    // バリデーションチェック
    if (!email) {
        alert("Email cannot be blank.");
        return;
    }

    // ローカルストレージ（登録済みユーザー）からデータを取得
    const users = JSON.parse(localStorage.getItem("users")) || [];
    
    // EmailとPasswordが一致するか確認[cite: 7]
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        // ログイン保持の設定（24時間）[cite: 7]
        if (rememberMe.checked) {
            const expiry = new Date().getTime() + (24 * 60 * 60 * 1000); // 24時間後[cite: 7]
            localStorage.setItem("loginSession", JSON.stringify({ email, expiry }));
        }

        alert("Login Successful!");
        window.location.href = "home.html"; // ホーム画面へ遷移[cite: 7]
    } else {
        alert("Invalid Email or Password."); // 不一致の場合[cite: 7]
    }
};
const users = [{ email: "huu@gmail.com", password: "123" }];

// 2. Local Storage に "users" という名前で保存
localStorage.setItem("users", JSON.stringify(users));

console.log("準備完了！ユーザー 'huu@gmail.com' を登録しました。");