
describe('MytestSuite',()=>{

    // it('FixturesDemoTest',()=>{

    //     cy.visit("https://practicetestautomation.com/practice-test-login/")

    //     cy.fixture('textPractice').then((data)=>{

    //         cy.get('#username').type(data.username)
    //         cy.get('#password').type(data.password)
    //         cy.get('#submit').click()


    //         cy.get('.post-title')
    //         .should('have.text',data.expected)

    //     })

        // cy.get('#username').type("student")
        //     cy.get('#password').type("Password123")
        //     cy.get('#submit').click()


        //     cy.get('.post-title')
        //     .should('have.text','Logged In Successfully')
        



       // Access through Hook - for multiple it blocks
    //     let userdata;
    //    before(()=>{
    //     cy.fixture('textPractice').then((data)=>{
    //        userdata=data;
    //     })
    //    })

       it.only('FixturesDemoTest', () => {

        cy.visit("https://practicetestautomation.com/practice-test-login/")
        cy.get('#username').type(userdata.username)
            cy.get('#password').type(userdata.password)
            cy.get('#submit').click()

            cy.get('.post-title')
            .should('have.text',userdata.expected)


       })

    })


