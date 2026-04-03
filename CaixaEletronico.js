
let nome = prompt("Olá, seja bem-vindo(a)! Qual o seu nome?");

var saldo = 100.5; //Float
function inicio() {

    let escolha = parseInt(prompt(nome + ', selecione uma opção:\n \n1.) Saldo \n2.) Extrato \n3.) Saque \n4.) Depósito \n5.) Transferência \n6.) Sair'));

 switch (escolha) {

        case 1:
            pedirSenha(ver_saldo);
            break;

        case 2:
            pedirSenha(extrato);
            break;

        case 3:
            pedirSenha(fazer_saque);
            break;

        case 4:
            pedirSenha(fazer_deposito);
            break;

        case 5:
            pedirSenha(fazer_transferência);
            break;

        case 6:
            sair();
            break;

        default:
            erro();
    }
}

function pedirSenha(funçãoAtual) {
    let validacao = parseInt(prompt('Por favor, insira a senha de acesso: '));

    if (validacao === 3589) {
        funçãoAtual();
    } else {
        alert('Senha inválida.');
        inicio();
    }
}

function ver_saldo() {
    alert('Seu saldo atual é: ' + saldo);
    inicio();
}

function extrato() {
    alert("Amazon -R$50 \nMercado Livre -R$100 \nDepósito +R$230,50 \nMercado -R$47");
    inicio();
}

function fazer_saque() {

    var saque = parseFloat(prompt('Qual o valor para saque?'));

    if (isNaN(saque) || saque === '') {
        alert('Por favor, informe um número:');
        fazer_saque();
    }
    else if (saque > saldo || saque <= 0) {
        alert("Operação não autorizada."); //Sempre que o usuário for sacar dinheiro, o valor restante não pode ser negativo, ou seja, caso o usuário tente sacar mais do que tem em saldo, a ação não deve ocorrer. Exiba uma mensagem de "Operação não autorizada".
        fazer_saque();
    }
    else {
        saldo -= saque;
        ver_saldo();
    }
}

function fazer_deposito() {
    var deposito = parseFloat(prompt('Qual o valor para depósito?'));
    // Not a Number
    if (isNaN(deposito) || deposito === '') {
        alert('Por favor, informe um número:');
        fazer_deposito();
    } else if (deposito <= 0) {
        alert("Operação não autorizada.")
        inicio();
    } else {
        saldo += deposito;
        ver_saldo();
    }
}

function fazer_transferência() {
    var conta = parseInt(prompt('Por favor, informe o número da conta:'));

    if (isNaN(conta) || conta === '') {
        alert('Por favor, informe um número de 5 digítos:')
    }
    else {
        var valor_transferência = parseFloat(prompt('Qual o valor que deseja transferir para a conta ' + conta + ":"));
    }
    if (valor_transferência > saldo) {
        alert('Saldo insuficiente.');

        fazer_transferência();
    }
    else if (valor_transferência <= 0) {

        alert("Operação não autorizada.");

        inicio();

    } else {

        saldo -= valor_transferência;

        alert('Transferência realizada com sucesso!');

        inicio();
    }

}

function erro() {
    alert('Por favor, informe um número entre 1 a 6:');
    inicio();
}

function sair() {
    var confirma = confirm('Você deseja sair?');
    if (confirma) {
        alert(nome + ', foi um prazer ter você por aqui.')
        window.close();
    } else {
        inicio();

    }
}

inicio();
