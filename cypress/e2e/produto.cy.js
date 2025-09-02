
describe('Tela do Produto',function(){
    beforeEach(function(){
        cy.visit('http://127.0.0.1:5500')
    })

    it('Cadastro do produto desejado com sucesso',function(){
        cy.get('#nome').type('Jaqueta')
        cy.get('#descricao').type('versão masculina')
        cy.get('#categoria').type('Roupas')

        cy.get('button').click()

        cy.get('#mensagem').should('contain', 'Produto cadastrado com sucesso')
    })

    
})