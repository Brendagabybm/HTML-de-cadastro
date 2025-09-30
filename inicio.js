function validarFormulario() {
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;
    const telefone = document.getElementById("telefone").value;
    const idade = parseInt(document.getElementById("idade").value);

    if (nome === "" || email === "" || senha === "") {
        alert("Por favor, preencha todos os campos obrigatórios!");
        return false;
    }

    if (isNaN(idade) || idade < 1) {
        alert("Idade inválida! Por favor, insira um número positivo.");
        return false;
    }

    return true;
}

function limparFormulario() {
    document.getElementById("formCadastro").reset();
}

function enviarFormulario() {
    if (validarFormulario()) {
        alert("Formulário enviado com sucesso!!");
        return false; 
    }

    return false; 
}
