let nome = "jose";
const x = 6.7;

function chamarVariavel(nome, x){
alert(`Nome: ${nome}\nValor de x: ${x}`);
}

function limparCampos() {
    document.getElementById("cpf").value = "";
    document.getElementById("senha").value = "";
}

function validarLogin() {

    // Capturando os valores dos campos
    let cpf = document.getElementById("cpf").value;
    let senha = document.getElementById("senha").value;

    // Verificando se os campos estão vazios
    if (cpf === "" || senha === "") {
        alert("Por favor, preencha o CPF e a senha!");
    } 
    else {
        alert("Bem-vindo!");
    }
}
