import { faker } from '@faker-js/faker';

describe('registro de usuários', () => {

    beforeEach(() => {
        cy.visit('http://localhost:3000/register')
    })

    it('deve cadastrar um usuário com sucesso', () => {
        const user = {
            username: faker.internet.username(),
            email: `${faker.string.uuid()}@email.com`,
            password: faker.internet.password()
        }

        cy.get('input[name=name]').type(user.username)
        cy.get('input[name=email]').type(user.email)
        cy.get('input[name=password]').type(user.password)
        cy.get('input[name=confirmPassword]').type(user.password)

        cy.contains('.btn', 'Cadastrar').click()
        cy.contains('h1', `Bem-vindo, ${user.username}!`).should('be.visible')
    })
})