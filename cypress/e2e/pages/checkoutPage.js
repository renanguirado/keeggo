import carrinhoPage from "./carrinhoPage";  

class checkoutPage {

    adicionarProduto() {
        cy.visit('http://localhost:3000/');
        const carrinho = new carrinhoPage();
        carrinho.adicionarProduto();
    }

    acessarCarrinho() {
        const carrinho = new carrinhoPage();
        carrinho.acessarCarrinho();
    }

    preencherCamposObrigatorios() {
        cy.get('#totals > .btn').click();
        cy.get('#first-name').type('João');
        cy.get('#last-name').type('Silva');
        cy.get('#address').type('rua qa');
        cy.get('#number').type('124');
        cy.get('#cep').type('01503000');
        cy.get('#email').type('renanalvaro22@gmail.com');    

        
    }

    escolherMetodoPagamentoPIX() {
        cy.get(':nth-child(4) > [name="payment-method"]').click();
    }

    aceitarTermos() {
        cy.get('[name="terms"]').click();
    }

    clicarFinalizarPedido() {
        cy.intercept('GET', '**/api/orders/*').as('getOrder');
        cy.get('.btn').click();
    }

    visualizarPaginaStatusPedido() {
        cy.wait('@getOrder')
            .its('response.statusCode')
            .should('eq', 200);
        
    }

    validarMensagemConfirmacao() {
        cy.get('h4').should('contain.text', 'Obrigado pelo seu pedido');
    }

    validarStatusPagamento() {
        cy.get(':nth-child(4) > strong').should('contain.text', 'Pagamento aprovado');
    }

}

export default checkoutPage;