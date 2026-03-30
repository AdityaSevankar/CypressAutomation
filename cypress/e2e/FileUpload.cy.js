import 'cypress-file-upload'
describe('fileUpload',()=>{
    it('Single file upload',()=>{

        cy.visit('http://the-internet.herokuapp.com/upload')

        cy.get('#file-upload').attachFile('text1.pdf')
        cy.get('#file-submit').click()

        cy.wait(5000)

        cy.get("div[class='example'] h3").should('have.text','File Uploaded!')

    })

    it('file upload - rename',()=>{

        cy.visit('http://the-internet.herokuapp.com/upload')

        cy.get('#file-upload').attachFile({filePath:'text1.pdf', fileName:'myfile.pdf'})
        cy.get('#file-submit').click()

        cy.wait(5000)

        cy.get("div[class='example'] h3").should('have.text','File Uploaded!')
    })

    it('file upload - drag and drop',()=>{

        cy.visit('http://the-internet.herokuapp.com/upload')

        cy.get('#drag-drop-upload').attachFile('text2.pdf',{subjectType: 'drag-n-drop'})

        cy.wait(4000);

        cy.get('#drag-drop-upload > .dz-preview > .dz-details > .dz-filename > span')
        .contains('text2.pdf'); 


    })

    it('multiple file upload',()=>{

        cy.visit('https://davidwalsh.name/demo/multiple-file-upload.php')

        cy.get('#filesToUpload').attachFile(["text1.pdf" ,"text2.pdf"]);

        cy.wait(4000);

        cy.get(':nth-child(6) > strong').should('contains.text','Files You Selected:');



    })

    it('file upload - shadow dom',()=>{

        cy.visit("https://www.htmlelements.com/demos/fileupload/shadow-dom/index.htm")

        cy.get('.smart-browse-input',{includeShadowDom:true}).attachFile('text1.pdf');
        cy.wait(4000);
        cy.get('.smart-item-name ',{includeShadowDom:true}).contains('text1.pdf');
        
    })
    
})