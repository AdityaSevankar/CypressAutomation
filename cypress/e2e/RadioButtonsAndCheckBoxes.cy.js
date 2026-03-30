
import 'cypress-mochawesome-reporter/register';
describe('Check UI Element',()=> {

     it("Checking Radio Buttons",()=>{

         cy.visit('https://testautomationpractice.blogspot.com/')


           //visibility of radio buttons
         cy.get('input#male').should('be.visible')
         cy.get('input#female').should('be.visible')

         //selecting radio buttons 
         cy.get('input#male').check().should('be.checked')
         cy.get('input#female').should('not.be.checked')
        
        //  cy.get('input#female').check().should('be.checked')
        //  cy.get('input#male').should('not.be.checked')

     })


    it("Checking CheckBox Buttons",()=>{

        cy.visit('https://testautomationpractice.blogspot.com/')

        // visibility of the element
       cy.get('input#sunday').should('be.visible')

       // selecting single check box -- sunday
       cy.get('input#sunday').check().should('be.checked')
        
       // unselecting single check box -- sunday
       cy.get('input#sunday').uncheck().should('not.be.checked')

       //// selecting all check box 
       cy.get('#sunday,#monday,#tuesday,#wednesday,#thursday,#friday,#saturday').check().should('be.checked')

       cy.get('#sunday,#monday,#tuesday,#wednesday,#thursday,#friday,#saturday').uncheck().should('not.be.checked')

       // select first/last check box 
       cy.get('#sunday,#monday,#tuesday,#wednesday,#thursday,#friday,#saturday').first().check().should('be.checked')

       cy.get('#sunday,#monday,#tuesday,#wednesday,#thursday,#friday,#saturday').last().check().should('be.checked')

    })
}) 