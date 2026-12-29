/// <reference types="cypress"/>

describe('Funcionalidade: Cadastro no Hub de Leitura', () => {

    beforeEach(() => {
        cy.visit('register.html')
    });

    it('Deve fazer cadastro com sucesso, usando função JS(no email, para que sempre gere um número aleatório e não tenha risco do teste quebrar por usar o mesmo e-mail', () => {
        let email = `teste${Date.now()}@teste.com`
        cy.get('#name').type('Pablo Ribeiro')
        cy.get('#email').type(email)
        cy.get('#phone').type('17987654321')
        cy.get('#password').type('Teste@123')
        cy.get('#confirm-password').type('Teste@123')
        cy.get('#terms-agreement').check()
        cy.get('#register-btn').click()
        //Resultado esperado
        cy.url().should('include', 'dashboard')
        cy.get('#user-name').should('contain', 'Pablo Ribeiro')

    });

    it('Deve exibir erro ao tentar cadastrar com senhas diferentes', () => {
        cy.get('#name').type('Pablo Ribeiro')
        cy.get('#email').type(`teste${Date.now()}@teste.com`)
        cy.get('#phone').type('17987654321')
        cy.get('#password').type('Teste@123')
        cy.get('#confirm-password').type('OutraSenha@123')
        cy.get('#terms-agreement').check()
        cy.get('#register-btn').click()
        // Validação da mensagem de erro de senhas diferentes
        cy.get(':nth-child(5) > .invalid-feedback').should('contain', 'Senhas não coincidem')
    });

    it('Deve exibir erro ao tentar cadastrar sem aceitar os termos (Cenário Negativo)', () => {
        cy.get('#name').type('Pablo Ribeiro')
        cy.get('#email').type(`teste${Date.now()}@teste.com`)
        cy.get('#phone').type('17987654321')
        cy.get('#password').type('Teste@123')
        cy.get('#confirm-password').type('Teste@123')
        cy.get('#register-btn').click()
        // Valida se a cor da fonte ficou vermelha
        cy.get('.form-check-label').should('have.css', 'color', 'rgb(220, 53, 69)')
    });

});