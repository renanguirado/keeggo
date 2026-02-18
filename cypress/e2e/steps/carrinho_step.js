import carrinhoPage from '../pages/carrinhoPage';
import {
  Given,
  When,
  Then,
  And,
} from "@badeball/cypress-cucumber-preprocessor";

const carrinho = new carrinhoPage();

Given('que eu estou na página de produtos disponíveis', () => {
    cy.visit('http://localhost:3000/');
});

When('escolho o moletom com capuz 1 e defino a quantidade 1', () => {
	carrinho.definirQuantidade();
});

When('clico no botão Adicionar ao carrinho', () => {
	carrinho.adicionarProduto();
});

When('clico no botão Carrinho', () => {
	carrinho.acessarCarrinho();
});

Then('o carrinho deve apresentar o produto Moletom com capuz 1', () => {
	carrinho.validarprodutoNoCarrinho();
});

Then('o sistema deve exibir corretamente no carrinho o valor e quantidade de produtos',  () => {
	carrinho.validarValorEQuantidade();
});
