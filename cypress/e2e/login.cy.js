/// <reference types="cypress"/>

describe('Funcionalidade: Login', () => {
    beforeEach(() => {
        cy.visit('login.html')
    });

    it('Deve fazer login com sucesso', () => {
        cy.get('#email').type('usuario@teste.com')
        cy.get('#password').type('user123')
        cy.get('#login-btn').click()
        //Caminho esperado: acesso à dashboard
        cy.url().should('include', 'dashboard')
    });

    it('Deve exibir mensagem de erro ao inserir senha incorreta', () => {
        cy.get('#email').type('usuario@teste.com')
        cy.get('#password').type('SenhaErrada123')
        cy.get('#login-btn').click()
        cy.get('#alert-container').should('contain', 'Email ou senha incorretos')
    });

    it('Deve validar mensagem de erro ao tentar logar com e-mail não cadastrado', () => {
        cy.get('#email').type('emailnaocadastrado@teste.com')
        cy.get('#password').type('Teste@123')
        cy.get('#login-btn').click()
        cy.get('#alert-container').should('contain', 'Email ou senha incorretos')
    });
});
