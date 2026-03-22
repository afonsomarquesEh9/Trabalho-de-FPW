document.addEventListener("DOMContentLoaded", () => {

    // ===== FORMULÁRIO =====
    const form = document.getElementById("formContato");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            abrirModal("Mensagem enviada com sucesso!");
            form.reset();
        });
    }

    // ===== MODAL =====
    const fechar = document.getElementById("fechar");
    const modal = document.getElementById("modal");
    const mensagem = document.getElementById("mensagemModal");

    function abrirModal(texto) {
        if (mensagem && modal) {
            mensagem.innerText = texto;
            modal.style.display = "block";
        }
    }

    if (fechar && modal) {
        fechar.onclick = function () {
            modal.style.display = "none";
        };

        window.onclick = function (event) {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        };
    }

    // ===== MENU RESPONSIVO =====
    const btnMenu = document.getElementById("btnMenu");
    const menu = document.getElementById("menu");

    if (btnMenu && menu) {
        btnMenu.addEventListener("click", () => {
            menu.classList.toggle("ativo");
        });
    }

});

const btnTema = document.getElementById("btnTema");

// ===== VERIFICA TEMA SALVO =====
if (localStorage.getItem("tema") === "dark") {
    document.body.classList.add("dark");
    if (btnTema) btnTema.innerText = "Tema ☀️";
} else {
    if (btnTema) btnTema.innerText = "Tema 🌙";
}

// ===== CLIQUE NO BOTÃO =====
if (btnTema) {
    btnTema.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            localStorage.setItem("tema", "dark");
            btnTema.innerText = "Tema ☀️"; // mostra sol
        } else {
            localStorage.setItem("tema", "light");
            btnTema.innerText = "Tema 🌙"; // mostra lua
        }

    });
}