/// <reference types="cypress" />

describe('CSS Locators', () => {

    it('csslocaters', () => {

        cy.visit("https://practicetestautomation.com/practice-test-login/")

        cy.get('#username').type("student")

        cy.get('#password').type("Password123")

        cy.get('#submit').click()

        // cy.get('#menu-item-43 > a').click()

    })
    

})

