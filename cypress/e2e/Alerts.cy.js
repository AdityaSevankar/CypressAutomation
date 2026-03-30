

describe('Alerts',()=>{

    //1) Javascript Alert: It will have some text and an ‘OK’ button
    it.only('js alert',()=>{

        cy.visit('http://the-internet.herokuapp.com/javascript_alerts')

        cy.get('button[onclick="jsAlert()"]').click(); // click for JS Alert

        cy.on('window',(t)=>{
            expect(t).to.cantains('I am a JS Alert');
        })

        cy.get('#result').should('have.text','You successfully clicked an alert');
    })


    //2) Javascript Confirm: It will have some text with ‘OK’ and ‘Cancel’ buttons

    it('js confirm alert -- ok',()=>{

        cy.visit('http://the-internet.herokuapp.com/javascript_alerts')

        cy.get('button[onclick="jsConfirm()"]').click()

        cy.on('window:confirm',(t)=>{
            expect(t).to.contains('I am a JS Confirm');

        })

        cy.get('#result').should('have.text','You clicked: Ok')      
    })


    it('js confirm alert -- cancle',()=>{

        cy.visit('http://the-internet.herokuapp.com/javascript_alerts')

        cy.get('button[onclick="jsConfirm()"]').click()

        cy.on('window:confirm',(t)=>{
            expect(t).to.contains('I am a JS Confirm');

        })

        cy.on('window:confirm',()=> false);

        cy.get('#result').should('have.text','You clicked: Cancel')      
    })

    //3) Javascript Prompt: It will have some text with a text box for user input along with ‘OK’ and ‘Cancel’ buttons.


    it('JS Confirm Alert with Promp',()=>{

        cy.visit('http://the-internet.herokuapp.com/javascript_alerts')

        cy.window().then((win) => {
            cy.stub(win,'prompt').returns('welcome');
        })

         cy.get("button[onclick='jsPrompt()']").click() 

        //  cy.on('window:prompt',()=> false);

        cy.get("#result").should('have.text','You entered: welcome')
        
    })



    //4) Authenticated Alert

    it.only('Authenticated Alert',()=>{
        
        // Apporoch 1
        /*cy.visit("https://the-internet.herokuapp.com/basic_auth",{auth:  
                                                                    {username: "admin",
                                                                        
                                                                    password: "admin"}

    })

    cy.get("div[class='example'] p").should('have.contain',"Congratulations")*/

    cy.visit("https://admin:admin@the-internet.herokuapp.com/basic_auth")

    cy.get("div[class='example'] p").should('have.contain',"Congratulations")

    })


    


})