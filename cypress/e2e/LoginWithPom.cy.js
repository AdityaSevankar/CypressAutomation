import Login from "../PageObject/LoginPage"

describe('POM',()=>{

    // General Approch
    it('LoginTest',()=>{

        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

        cy.get("input[placeholder='Username']").type('Admin')

        cy.get("input[placeholder='Password']").type('admin123')

        cy.get("button[type='submit']").click() 

        cy.get(".oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module").should('have.text','Dashboard')

    })


    // using pom 
    it('LoginTest',()=>{

        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

        const ln= new Login ;

        ln.setUserName("Admin")
        ln.setPassword("admin123")
        ln.ClickSubmit()
        ln.verifyLogin()

    })

    //using pom with fixture 

    it.only('LoginTest',()=>{

    cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

        cy.fixture('testPractice').then((data)=>{
            const ln= new Login ;

            ln.setUserName(data.username)
            ln.setPassword(data.password)
            ln.ClickSubmit()
            ln.verifyLogin()

        })


    })

    
})