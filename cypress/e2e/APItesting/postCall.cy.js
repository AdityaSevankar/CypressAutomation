describe("API Testing", () => {

    it("Hard coded JSON object create", () => {

        const requestBody = {
            title: "Learn Adii-12" + Math.random(),   // dynamic to avoid duplicate issue
            author: "Adii-12",
            genre: "QA",
            yearPublished: 2026
        };

        cy.request({
            method: 'POST',
            url: 'https://library-api.postmanlabs.com/books',
            headers: {
                'Content-Type': 'application/json'
            },
            body: requestBody
        }).then((response) => {

            // Status validation
            expect(response.status).to.eq(201);

            // Response validation
            expect(response.body.title).to.eq(requestBody.title);
            expect(response.body.author).to.eq(requestBody.author);
            expect(response.body.genre).to.eq(requestBody.genre);
            expect(response.body.yearPublished).to.eq(requestBody.yearPublished);

        });

    });

});