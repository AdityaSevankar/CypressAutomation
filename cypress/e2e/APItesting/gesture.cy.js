describe('Gesture Tests', () => {
    it('get user', () => {
       cy.request({
        method: 'GET',
        url: 'https://gorest.co.in/public/v2/users',
        herders: {
            'Authorization': 'Bearer 70e9ada0bf6750bfa85ce7ff46d515f1d77298dd2c10fed0c1687090f1045a1c'
        }

       })
       .then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body.length).to.eq(10)
        
            
        })
    })
   
})