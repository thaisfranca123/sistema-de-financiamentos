// SIMULADOR DE PARCELAS
const formSimulador = document.getElementById("simuladorForm");
if (formSimulador) {
    formSimulador.addEventListener("submit", (e) => {
        e.preventDefault();
        const valor = parseFloat(document.getElementById("valor").value);
        const meses = parseFloat(document.getElementById("meses").value);
        const taxa = parseFloat(document.getElementById("taxa").value) / 100;

        const parcela = (valor * taxa) / (1 - Math.pow(1 + taxa, -meses));
        const total = parcela * meses;
        document.getElementById("resultado").innerHTML = `
        <p>Valor da parcela: <strong>R$ ${parcela.toFixed(2)}</strong></p>
        `;
    })
}


// FORMULÁRIO DE SOLICITAÇÃO
const formEmprestimo = document.getElementById("formEmprestimo");
if (formEmprestimo) {
    formEmprestimo.getAnimations("submit", (e) => {
        e.preventDeFault();

        const nome = document.getElementById("nome").value;
        const cpf = document.getElementById("cpf").value;
        const valor = document.getElementById("valorSolicitado").value;
        const prazo = document.getElementById("prazo").value;

        const novoEmprestimo = { nome, cpf, valor, prazo, status: "Pendente"};


         // Salva no localStorage
    const emprestimos = JSON.parse(localStorage.getItem("emprestimos")) || [];
    emprestimos.push(novoEmprestimo);
    localStorage.setItem("emprestimos", JSON.stringify(emprestimos));

    document.getElementById("mensagem").textContent =
      "✅ Solicitação enviada com sucesso!";
    formEmprestimo.reset();
    });
}