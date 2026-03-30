describe('handling iframes',()=>{

    it('appraoch 1',()=>{
        cy.visit('http://the-internet.herokuapp.com/iframe');  
       
        const iframe=cy.get('#mce_0_ifr')
            .its('0.contentDocument.body')
            .should('be.visible')
            .then(cy.wrap);

        //iframe.clear().type("Welcome");

        iframe.clear().type("Welcome {ctrl+a}");
        cy.get("[aria-label='Bold']").click();
    
       
    })

    it('appraoch2 - using custom command',()=>{
        cy.visit('http://the-internet.herokuapp.com/iframe');  
       
        //cy.getIframe('#mce_0_ifr').clear().type('Welcome');

        cy.getIframe('#mce_0_ifr').clear().type("Welcome {ctrl+a}");
        cy.get("[aria-label='Bold']").click();
       
    })

    it.only('appraoch3 - byusing cypress-siframe plugin',()=>{

        cy.visit('http://the-internet.herokuapp.com/iframe');  
       
        cy.frameLoaded('#mce_0_ifr');

        cy.iframe('#mce_0_ifr').clear().type('welcome {cmd+a}')

         cy.get("[aria-label='Bold']").click();

    })


})