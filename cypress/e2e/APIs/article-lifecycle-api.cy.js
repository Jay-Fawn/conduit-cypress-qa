/// <reference types="cypress" /> 

describe('API flow', () => {
  
it('User should be able to log in using API with valid credentials', () => {
  cy.request({
    method: 'POST',
    url: 'https://conduit-api.bondaracademy.com/api/users/login',
    body: {
      "user": {
        email: 'jaguilar66249@gmail.com',
        password: 'test2091'
      }
    }
  }).then((response) => {
    expect(response.status).to.eq(200);
  });
})

  it('article should be created with apis', () => {
  cy.request({
    method: 'POST',
    url: 'https://conduit-api.bondaracademy.com/api/users/login',
    body: {
      "user": {
        email: 'jaguilar66249@gmail.com',
        password: 'test2091'
      }
    }
  }).then((response) => {
    expect(response.status).to.eq(200);
    const accessToken = 'Token '+response.body.user.token;

    cy.request({
      method: 'POST',
      url: 'https://conduit-api.bondaracademy.com/api/articles',
      body: {
        "article": {
          "title": "Test Article Title",
          "description": "Test Article About",
          "body": "Test Article Content",
          "tagList": ["Test Article Tags"]
        }
      },
      headers: {
        'Authorization': accessToken
      }
    }).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body.article.title).to.eq("Test Article Title");
    })
   });
  });

  it('article should be deleted with apis', () => {
  cy.request({
    method: 'POST',
    url: 'https://conduit-api.bondaracademy.com/api/users/login',
    body: {
      "user": {
        email: 'jaguilar66249@gmail.com',
        password: 'test2091'
      }
    }
  }).then((response) => {
    expect(response.status).to.eq(200);
    const accessToken = 'Token '+response.body.user.token;

    cy.request({
      method: 'DELETE',
      url: 'https://conduit-api.bondaracademy.com/api/articles/Test-Article-Title-51959',
      headers: {
        'Authorization': accessToken
      }
    }).then((response) => {
      expect(response.status).to.eq(204);
    });
    
  });
 }); 
});