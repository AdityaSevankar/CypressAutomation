describe('Mysuite',()=>{

    it ('Capture screenshots & Videos', ()=>{

        cy.visit("https://practicetestautomation.com/")

        // cy.screenshot("homepage");

        // cy.wait(4000);

        //Automatically capture Screenshot & Video on failure - should run through CLI
        //npx cypress run --record --spec "spec file name"

        // cy.get("img[alt='Practice Test Automation']").screenshot("logo")

        cy.get("li[id='menu-item-20'] a").click()
        cy.get("body > div:nth-child(2) > div:nth-child(1) > section:nth-child(2) > div:nth-child(1) > div:nth-child(1) > article:nth-child(1) > div:nth-child(2) > div:nth-child(6) > div:nth-child(2) > p:nth-child(1)").should('have.text','Test Table')

    })

})