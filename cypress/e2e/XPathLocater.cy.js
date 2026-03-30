/// <reference types="cypress" />

describe('XPath Locators', () => {

    it('Login Test', () => {

        cy.visit("https://practicetestautomation.com/")

        cy.xpath("//input[@name='data[form_field_OTlkMTBlNjFjOGUwX2ZpcnN0X25hbWU=]']").type("hallo")

        cy.xpath("//input[@id='form_email_7']").type("asdfgh@gmail.com")

        cy.xpath("//input[@class='mailpoet_submit']").click()

        cy.get('#menu-item-21 > a').click()

        cy.get(':nth-child(8) > .is-style-fill > .wp-block-button__link').click()




    })

})