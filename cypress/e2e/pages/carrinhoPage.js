class carrinhoPage {

    definirQuantidade() {
        cy.visit('http://localhost:3000/');

        cy.get('#quantity-1')
            .clear()
            .type('1');

        cy.get('.card-body > :nth-child(3)')
            .invoke('text')
            .then((texto) => {

                const valorLimpo = texto.replace('Preço: R$', '').trim();
                const valorNumero = parseFloat(valorLimpo);

                cy.wrap(valorNumero).as('valorProduto');
            });
    }

    adicionarProduto() {
        cy.intercept('GET', '**/api/carrinho/1').as('adicionarAoCarrinho');

        cy.get('[data-id="1"]').click();

        cy.wait('@adicionarAoCarrinho')
            .its('response.statusCode')
            .should('be.oneOf', [200, 304]);
    }


    acessarCarrinho() {
        cy.get(':nth-child(2) > .nav-link').click();
    }

    validarprodutoNoCarrinho() {
        cy.get('legend')
            .should('contain', 'Moletom com capuz "Se você acha que nada é impossível..."');
    }

    validarValorEQuantidade() {
        cy.get('@valorProduto').then((valorProduto) => {

            cy.get('#total-products')
                .invoke('text')
                .then((texto) => {

                    const valorExtraido = parseFloat(
                        texto.split('R$')[1].trim()
                    );

                    if (valorExtraido === valorProduto) {
                        cy.log('✅ Valor confere');
                    } else {
                        cy.log('❌ Valor NÃO confere');
                    }

                    expect(valorExtraido).to.equal(valorProduto);
                });
        });
    }
}

export default carrinhoPage;
