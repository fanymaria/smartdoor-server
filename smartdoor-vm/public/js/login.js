"use strict";
const submit = document.querySelector("#submit");
const form = document.querySelector("form");

submit.addEventListener("click", async (e) => {
    e.preventDefault();
    document.querySelector("#username--error").textContent = "";
    document.querySelector("#password--error").textContent = "";
    
    const username = form.username.value;
    const password = form.password.value;
    
    await fetch("/api/v1/user/login", {
        headers: {
            "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
            username: username,
            password: password,
        }),
    })
        .then((res) => {
            return res.json();
        })
        .then((data) => {
            if (!data.success) throw data;
            setToast({
                status: "success",
                title: "Login Success",
                msg: "Success authenticate user",
            });
            return (window.location = "/dashboard");
        })
        .catch((err) => {
            if (err) {
                // =========================================================
                // TAMBAHAN: Tangkap penolakan IP Whitelist agar tidak crash
                // =========================================================
                if (typeof err.data?.errors === 'string') {
                    // Munculkan Pop Up Alert dari browser
                    alert(`🚨 LOGIN DITOLAK\n\n${err.data.errors}`);
                    
                    // (Opsional) Jika ingin pakai Toast UI Anda, hapus garis miring di bawah:
                    // setToast({ status: "error", title: "Akses Ditolak", msg: err.data.errors });
                    
                    return; // Wajib ada 'return' agar tidak lanjut ke baris 37
                }
                // =========================================================

                const errors = err.data.errors;
                for (const error in errors) {
                    try {
                        document.querySelector(
                            `#${errors.errors.type}--error`
                        ).textContent = errors[error].detail;
                    } catch (e) {
                        console.error(e);
                    }
                }
            }
        });
});