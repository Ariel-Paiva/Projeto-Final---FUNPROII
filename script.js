
// ATIVIDADE 8 - Evento de clique

function mostrarMensagem() {
    document.getElementById("resultado").textContent =
        "Você clicou no botão com sucesso!";
}


// ATIVIDADE 9 - Evento de teclado

document.getElementById("mensagem").addEventListener("keyup", function () {

    const quantidade = this.value.length;

    document.getElementById("contador").textContent =
        "Quantidade de caracteres: " + quantidade;

});


// ATIVIDADE 11 - Validação do login

function validarLogin(event) {

    event.preventDefault();

    const user = document.getElementById("user").value;
    const pass = document.getElementById("pass").value;

    if (user === "admin" && pass === "1234") {

        window.location.href = "sucesso.html";

    } else {

        window.location.href = "erro.html";

    }

}
