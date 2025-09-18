describe('login', () => {

  beforeEach(() => {
    cy.visit('http://localhost:3000')
  })

  it('deve realizar login com sucesso', () => {
    cy.get('[name="email"]').type('joao@email.com')
    cy.get('[name="password"]').type('123456')

    cy.contains('.btn', 'Entrar').click()
    cy.contains('h1', 'Bem-vindo, João Silva!').should('be.visible')
  })

  it('não deve realizar login com credenciais inválidas', () => {
    cy.get('[name="email"]').type('joao@email.com')
    cy.get('[name="password"]').type('1234567')

    cy.contains('.btn', 'Entrar').click()
    cy.get('.toast').should('contain.text', 'Credenciais inválidas')
  })

  it('não deve realizar login com as credenciais em branco', () => {

    cy.contains('.btn', 'Entrar').click()
    cy.contains('label', 'Email')
      .parent()
      .find('.field-error')
      .should('have.text', 'Informe o email')


    cy.contains('label', 'Senha')
        .parent()
        .find('.field-error')
        .should('have.text', 'Informe a senha')
  })

  it('deve exibir as validações de campo não preenchido ao sair do campo', () => {

    cy.get('[name="email"]').focus().blur()
    cy.get('[name="password"]').focus().blur()

    cy.contains('label', 'Email')
      .parent()
      .find('.field-error')
      .should('have.text', 'Informe o email')

    cy.contains('label', 'Senha')
      .parent()
      .find('.field-error')
      .should('have.text', 'Informe a senha')

    cy.get('[name="email"]').type('joao@email.com').blur()
    cy.contains('label', 'Email')
      .parent()
      .find('.field-error')
      .should('not.exist')

    cy.get('[name="password"]').type('123456').blur()
      cy.contains('label', 'Senha')
        .parent()
        .find('.field-error')
        .should('not.exist')
  })

  it('deve exibir a mensagem de e-mail inválido', () => {
    cy.get('[name="email"]').type('joao@email').blur()

    cy.get('.toast').should('contain.text', 'Email inválido')
  })

  it('deve esconder a senha do usuário', () => {
    cy.get('[name="password"]').should('have.attr', 'type', 'password')
  })

  it('a âncora Cadastre-se deve direcionar para a tela de registro', () => {
    cy.contains('a', 'Cadastre-se').should('have.attr', 'href', '/register')
  })

})