
console.log("JavaScript conectado!");

let linhaEmEdicao = null;

const campoBusca = document.querySelector("#produtos-busca");
const campoFiltro = document.querySelector("#produtos-filtro");

const campoNome = document.querySelector("#produtoDialog-campo-1-2");
const campoCodigo = document.querySelector("#produtoDialog-campo-1-3");

const campoCategoria = document.querySelector("#produtoDialog-campo-2-1");
const campoFornecedor = document.querySelector("#produtoDialog-campo-2-2");

const campoPreco = document.querySelector("#produtoDialog-campo-3-1");
const campoAtivo = document.querySelector("#produtoDialog-campo-3-3");

const botaoSalvar = document.querySelector("#salvar-produto");

const tabela = document.querySelector("#tabela-produtos tbody");

function filtrarProdutos() {

    const pesquisa = campoBusca.value.toLowerCase();
    const filtroSelecionado = campoFiltro.value;

    const linhasProdutos = document.querySelectorAll(
        "#tabela-produtos tbody tr"
    );

    linhasProdutos.forEach(function(linha) {

        const nomeProduto = linha.textContent.toLowerCase();
        const categoriaProduto = linha.cells[2].textContent;

        const categoriaCorresponde =
            filtroSelecionado === "" ||
            (filtroSelecionado === "1" && categoriaProduto === "Periféricos") ||
            (filtroSelecionado === "2" && categoriaProduto === "Monitores") ||
            (filtroSelecionado === "3" && categoriaProduto === "Cabos e adaptadores");

        if (nomeProduto.includes(pesquisa) && categoriaCorresponde) {
            linha.style.display = "";
        } else {
            linha.style.display = "none";
        }

    });
}

campoBusca.addEventListener("input", filtrarProdutos);
campoFiltro.addEventListener("change", filtrarProdutos);

botaoSalvar.addEventListener("click", function() {

    const nome = campoNome.value;
    const codigo = campoCodigo.value;

    const categoria = campoCategoria.options[
        campoCategoria.selectedIndex
    ].text;

    const fornecedor = campoFornecedor.options[
        campoFornecedor.selectedIndex
    ].text;

    const preco = campoPreco.value;
    const ativo = campoAtivo.checked;

    if (linhaEmEdicao !== null) {

        const colunaProduto = linhaEmEdicao.cells[1];

        colunaProduto.querySelector("span").textContent = nome;

        const codigoElemento = colunaProduto.querySelector("small");

        if (codigo !== "") {
            codigoElemento.textContent = "EAN " + codigo;
        } else {
            codigoElemento.textContent = "Não informado";
        }

        linhaEmEdicao.cells[2].textContent = categoria;
        linhaEmEdicao.cells[3].textContent = fornecedor;

        linhaEmEdicao.cells[4].textContent =
            "R$ " + Number(preco).toFixed(2).replace(".", ",");

        const badge = linhaEmEdicao.cells[6].querySelector("span");

        if (ativo) {
            badge.textContent = "Ativo";
            badge.className = "badge text-bg-success";
        } else {
            badge.textContent = "Inativo";
            badge.className = "badge text-bg-secondary";
        }

    } else {

        const novaLinha = document.createElement("tr");

        const colunaId = document.createElement("th");

        const ids = Array.from(tabela.rows).map(function(linha) {
            return Number(linha.cells[0].textContent);
        });

        colunaId.textContent = Math.max(0, ...ids) + 1;

        novaLinha.appendChild(colunaId);

        const colunaProduto = document.createElement("td");

        const nomeElemento = document.createElement("span");
        nomeElemento.textContent = nome;

        const codigoElemento = document.createElement("small");

        if (codigo !== "") {
            codigoElemento.textContent = "EAN " + codigo;
        } else {
            codigoElemento.textContent = "Não informado";
        }

        codigoElemento.classList.add("text-secondary");

        colunaProduto.appendChild(nomeElemento);
        colunaProduto.appendChild(document.createElement("br"));
        colunaProduto.appendChild(codigoElemento);

        novaLinha.appendChild(colunaProduto);

        const colunaCategoria = document.createElement("td");
        colunaCategoria.textContent = categoria;
        novaLinha.appendChild(colunaCategoria);

        const colunaFornecedor = document.createElement("td");
        colunaFornecedor.textContent = fornecedor;
        novaLinha.appendChild(colunaFornecedor);

        const colunaPreco = document.createElement("td");

        colunaPreco.textContent =
            "R$ " + Number(preco).toFixed(2).replace(".", ",");

        colunaPreco.classList.add("text-end", "text-nowrap");

        novaLinha.appendChild(colunaPreco);

        const colunaData = document.createElement("td");

        colunaData.textContent = new Date().toLocaleString("pt-BR");

        novaLinha.appendChild(colunaData);

        const colunaAtivo = document.createElement("td");

        const badgeAtivo = document.createElement("span");

        if (ativo) {
            badgeAtivo.textContent = "Ativo";
            badgeAtivo.classList.add("badge", "text-bg-success");
        } else {
            badgeAtivo.textContent = "Inativo";
            badgeAtivo.classList.add("badge", "text-bg-secondary");
        }

        colunaAtivo.appendChild(badgeAtivo);
        novaLinha.appendChild(colunaAtivo);

        const colunaAcoes = document.createElement("td");

        const grupoBotoes = document.createElement("div");
        grupoBotoes.classList.add("d-flex", "gap-2");

        const botaoEditar = document.createElement("button");

        botaoEditar.textContent = "Editar";
        botaoEditar.type = "button";

        botaoEditar.classList.add(
            "btn",
            "btn-sm",
            "btn-outline-primary"
        );

        botaoEditar.addEventListener("click", function() {

            linhaEmEdicao = novaLinha;

            campoNome.value =
                linhaEmEdicao.cells[1].querySelector("span").textContent;

            const codigoProduto =
                linhaEmEdicao.cells[1].querySelector("small").textContent;

            if (codigoProduto !== "Não informado") {
                campoCodigo.value = codigoProduto.replace("EAN ", "");
            } else {
                campoCodigo.value = "";
            }

            const categoriaProduto = linhaEmEdicao.cells[2].textContent;

            const opcaoCategoria = Array.from(
                campoCategoria.options
            ).find(function(opcao) {
                return opcao.text === categoriaProduto;
            });

            campoCategoria.value = opcaoCategoria.value;

            const fornecedorProduto = linhaEmEdicao.cells[3].textContent;

            const opcaoFornecedor = Array.from(
                campoFornecedor.options
            ).find(function(opcao) {
                return opcao.text === fornecedorProduto;
            });

            campoFornecedor.value = opcaoFornecedor.value;

            const precoProduto = linhaEmEdicao.cells[4].textContent;

            campoPreco.value = precoProduto
                .replace("R$ ", "")
                .replace(".", "")
                .replace(",", ".");

            const statusProduto = linhaEmEdicao.cells[6]
                .querySelector("span").textContent;

            campoAtivo.checked = statusProduto === "Ativo";

            const modal = bootstrap.Modal.getOrCreateInstance(
                document.querySelector("#produtoDialog")
            );

            modal.show();

        });

        const botaoExcluir = document.createElement("button");

        botaoExcluir.textContent = "Excluir";
        botaoExcluir.type = "button";

        botaoExcluir.classList.add(
            "btn",
            "btn-sm",
            "btn-outline-danger"
        );

        botaoExcluir.addEventListener("click", function() {
            novaLinha.remove();
            filtrarProdutos();
        });

        grupoBotoes.appendChild(botaoEditar);
        grupoBotoes.appendChild(botaoExcluir);

        colunaAcoes.appendChild(grupoBotoes);

        novaLinha.appendChild(colunaAcoes);

        tabela.appendChild(novaLinha);

    }

    linhaEmEdicao = null;

    filtrarProdutos();

    const modal = bootstrap.Modal.getOrCreateInstance(
        document.querySelector("#produtoDialog")
    );

    modal.hide();

    campoNome.value = "";
    campoCodigo.value = "";
    campoCategoria.value = "";
    campoFornecedor.value = "";
    campoPreco.value = "";
    campoAtivo.checked = true;

});

var app = angular.module("estoqueApp", []);

app.controller("ProdutoController", function($scope) {

    $scope.produtos = [
    {
        id: 1,
        nome: "Teclado Mecânico",
        categoria: "Periféricos",
        preco: 150
    },
    {
        id: 2,
        nome: "Monitor Dell",
        categoria: "Monitores",
        preco: 850
    },
    {
        id: 3,
        nome: "Cabo HDMI",
        categoria: "Cabos e adaptadores",
        preco: 35
    }
];
     $scope.mensagem = "AngularJS conectado com sucesso!";

});
