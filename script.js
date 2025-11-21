// Aguarda o HTML da página ser completamente carregado antes de executar o script
document.addEventListener("DOMContentLoaded", () => {

    const cardContainer = document.querySelector(".card-container");
    const caixaBusca = document.querySelector("#caixa-busca");
    const botaoBusca = document.querySelector("#botao-busca");
    let dados = [];

    // Função que desenha os cards na tela
    function redenrizarCards(dadosParaRenderizar) {
        // 1. Limpa os resultados anteriores
        cardContainer.innerHTML = "";

        // 2. Cria e exibe um card para cada item nos dados filtrados
        for (let dado of dadosParaRenderizar) {
            let article = document.createElement("article");
            article.classList.add("card");
            article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p> ${dado.data_criacao}</p>
            <p>${dado.descricao}</p>
            <a href="${dado.link}" 
            target="_blank">Saiba mais</a>
            `;
            cardContainer.appendChild(article);
        }
    }

    // "Ouve" o evento de clique no botão "Buscar"
    botaoBusca.addEventListener("click", () => {
        const termoBusca = caixaBusca.value.toLowerCase();

        // Se a caixa de busca estiver vazia, mostra todos os cards
        if (termoBusca === "") {
            redenrizarCards(dados);
        } else {
            // Filtra os dados com base no que foi digitado
            const dadosFiltrados = dados.filter(dado => {
                return dado.nome.toLowerCase().includes(termoBusca);
            });

            // Renderiza apenas os cards filtrados
            redenrizarCards(dadosFiltrados);
        }
    });

    // Função que busca os dados iniciais do data.json
    fetch("data.json")
        .then(resposta => resposta.json())
        .then(dadosJson => {
            dados = dadosJson; // Guarda a lista completa
            redenrizarCards(dados); // Mostra todos os cards na primeira vez
        });
});