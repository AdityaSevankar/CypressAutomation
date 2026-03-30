import 'cypress-iframe'
import '@4tw/cypress-drag-drop'

describe('mouseOperation',()=>{

    it('MouseOver', () => {
      cy.viewport('macbook-16')
      cy.visit("https://demo.opencart.com/");
      
      cy.get("#narbar-menu > ul > li:nth-child(1) > div > div > ul > li:nth-child(2) > a").should('not.be.visible')
      cy.get("#narbar-menu > ul > li:nth-child(1)").trigger('mouseover').click();
      cy.get("#narbar-menu > ul > li:nth-child(1) > div > div > ul > li:nth-child(2) > a").should('be.visible')
   
    });  


    it('Right click',()=>{

        //Apporoch 1
         cy.visit("http://swisnl.github.io/jQuery-contextMenu/demo.html");
        // cy.get('.context-menu-one').trigger('contextmenu')

        // cy.get('.context-menu-icon-copy').should('be.visible')

        // cy.get('.context-menu-one').trigger('contextmenu')
        

        //Apporoch 2
        cy.get('.context-menu-one').rightclick()
        cy.get('.context-menu-icon-copy').should('be.visible')

    })

    it('Double click',()=>{
        
        cy.visit('https://www.w3schools.com/tags/tryit.asp?filename=tryhtml5_ev_ondblclick3');

        cy.frameLoaded('#iframeResult'); // load the frame 

        //Apporoch 1
        // cy.iframe('#iframeResult').find("button[ondblclick='myFunction()']").trigger('dblclick')
        // cy.iframe('#iframeResult').find('#field2').should('have.value','Hello World!');

        //Apporoch 2

        cy.iframe('#iframeResult').find("button[ondblclick='myFunction()']").dblclick();
        cy.iframe('#iframeResult').find('#field2').should('have.value','Hello World!');
    })


    it('Drag and Drop using plugin ',()=>{

            cy.visit('http://www.dhtmlgoodies.com/scripts/drag-drop-custom/demo-drag-drop-3.html')
      cy.get('#box6').drag('#box106', {force: true});

    })

    it('Scrolling page',()=>{

        cy.visit('https://www.worldometers.info/geography/flags-of-the-world/')

        cy.get("img[alt='Flag of India']").scrollIntoView({duration:2000});  
        cy.get("img[alt='Flag of India']").should('be.visible')


        cy.get("footer[class='text-sm']").scrollIntoView({duration:4000});
    })
})