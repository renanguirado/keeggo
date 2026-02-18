import CheckoutPage from '../pages/checkoutPage';
import CarrinhoPage from '../pages/carrinhoPage';
import {
  Given,
  When,
  Then,
} from "@badeball/cypress-cucumber-preprocessor";

const checkout = new CheckoutPage();
const carrinho = new CarrinhoPage();

Given('que eu tenha ao menos 1 produto no carrinho', () => {
  cy.visit('http://localhost:3000/');
  carrinho.adicionarProduto();
  carrinho.acessarCarrinho();
});

When('preencho todos os campos obrigatórios', () => {
  checkout.preencherCamposObrigatorios();
});

When('escolho o método de pagamento PIX', () => {
  checkout.escolherMetodoPagamentoPIX();
});

When('aceito os Termos e Condições', () => {
  checkout.aceitarTermos();
});

When('clico no botão Finalizar pedido', () => {
  checkout.clicarFinalizarPedido();
});

Then('devo visualizar a página Status do Pedido', () => {
  checkout.visualizarPaginaStatusPedido();
});

Then('deve ser exibida a mensagem de confirmação Obrigado pelo seu pedido', () => {
  checkout.validarMensagemConfirmacao();
});


Then('deve ser exibido o Status do pagamento como Pagamento aprovado', () => {
  checkout.validarStatusPagamento();
});
