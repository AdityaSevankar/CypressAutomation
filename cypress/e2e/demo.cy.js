describe("demo",() =>{
    it('demotest', () => {
        cy.visit('www.google.com')

        cy.get('[name="q"]').type('cypress')

        cy.get('.FPdoLc > center > [name="btnK"]').click()

        
    })
})



