Feature: Checkout simples pagamento via PIX

  Background:
    Given que eu tenha ao menos 1 produto no carrinho

  Scenario: Finalizar o checkout pagando via PIX
    When preencho todos os campos obrigatórios
    And escolho o método de pagamento PIX
    And aceito os Termos e Condições
    And clico no botão Finalizar pedido
    Then devo visualizar a página Status do Pedido
    And deve ser exibida a mensagem de confirmação Obrigado pelo seu pedido
    And deve ser exibido o Status do pagamento como Pagamento aprovado