// DARK MODE
const btnDark = document.getElementById("darkToggle");

btnDark.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    btnDark.textContent = 
        document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// FORM VALIDATION
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let nama = document.getElementById("nama").value.trim();
    let email = document.getElementById("email").value.trim();
    let pesan = document.getElementById("pesan").value.trim();

    if (!nama || !email || !pesan) {
        alert(" Semua field wajib diisi!");
        return;
    }

    alert("✔ Pesan berhasil dikirim!");
    form.reset();
});