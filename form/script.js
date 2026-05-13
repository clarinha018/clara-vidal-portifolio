document.addEventListener("DOMContentLoaded", () => {

    const card = document.querySelector(".card");
    const btnLogin = document.querySelector(".loginButton");
    const btnCadastro = document.querySelector(".cadastroButton");

    // botão "Faça Login"
    btnLogin.addEventListener("click", (e) => {
        e.preventDefault();

        card.classList.remove("cadastroActive");
        card.classList.add("loginActive");
    });

    // botão "Cadastre-se"
    btnCadastro.addEventListener("click", (e) => {
        e.preventDefault();

        card.classList.remove("loginActive");
        card.classList.add("cadastroActive");
    });

    // impede os forms de resetarem o estado da tela
    const forms = document.querySelectorAll("form");

    forms.forEach((form) => {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
        });
    });

});