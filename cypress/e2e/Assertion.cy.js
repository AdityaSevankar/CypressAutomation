
describe('AssertionDemo',() => {

    it('implicit assertion',()=>{

        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

        // should  and 
        // cy.url().should('include','orangehrmlive.com')
        // cy.should('eq','https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        // cy.should('contain','orangehrm')



        // cy.url().should('include','orangehrmlive.com')
        // .should('eq','https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        // .should('contain','orangehrm')

        cy.url().should('include','orangehrmlive.com')
        .and('eq','https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        .and('contain','orangehrm')
        .and('not.contain','ormorgan')


        cy.title().should('include','Orange')
        .and('eq','OrangeHRM')
        .and('contain','HRM')


        cy.get('.orangehrm-login-branding > img').should('be.visible') // logo visible
        .and('exist') // logo exist 


        cy.xpath("//a").should('have.length','5') // no of links 

        cy.get("input[placeholder='Username']").type('Admin')

        cy.get("input[placeholder='Username']").should('have.value','Admin') // value 

    })


    it('Expicit Assertion',() => {

        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

        cy.get('input[name="username"]').type('Admin')

        cy.get('input[name="password"]').type('admin123')

        cy.get('button[type="submit"]').click() 


        let expName="Nikita user";

        cy.get('.oxd-userdropdown-name').then((x)=>{

            let actName= x.text();

            // BDD style
            expect(actName).to.equal(expName)
            expect(actName).to.not.equal(expName)

            //TDD Style
            assert.equal(actName,expName)
            assert.not.equal(actName,expName)

        })


    })

})