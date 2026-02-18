Feature: Adicionar produto ao carrinho de Compras

  Background: Given que eu estou na página de produtos disponíveis

    Scenario: Adicionar um produto no carrinho
        When escolho o moletom com capuz 1 e defino a quantidade 1
        And clico no botão Adicionar ao carrinho
        And clico no botão Carrinho
        Then o carrinho deve apresentar o produto Moletom com capuz 1
        And o sistema deve exibir corretamente no carrinho o valor e quantidade de produtos