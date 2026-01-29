const API_BASE = "http://127.0.0.1:8000/api/";

async function login() {
    const user = document.getElementById('user').value;
    const pass = document.getElementById('pass').value;
    const btn = document.getElementById('btnLogin');

    btn.innerHTML = '<span class="loading loading-spinner"></span> Authenticating...';
    btn.disabled = true;

    try {
        const res = await fetch(`${API_BASE}login/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: user, password: pass })
        });

        if (res.ok) {
            const data = await res.json();
            localStorage.setItem('token', data.access);
            window.location.href = 'dashboard.html';
        } else {
            throw new Error("Gagal");
        }
    } catch (err) {
        alert("Akses Ditolak: Periksa Username/Password Anda!");
        btn.innerHTML = 'Sign In';
        btn.disabled = false;
    }
}

function checkAuth() {
    if (!localStorage.getItem('token')) window.location.href = 'login.html';
}

function logout() {
    localStorage.clear();
    window.location.href = 'login.html';
}
