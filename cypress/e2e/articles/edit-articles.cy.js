/// <reference types="cypress" />

import LoginPage from "../../../PageObjects/loginPage";
import ArticlePage from "../../../PageObjects/articleFeed";
const articlePage = new ArticlePage();

describe('Edit Article Validation', () => {
  beforeEach(() => {
    LoginPage.LoginUser();
  });
  
  it('user should be able to edit an article they created', () => {
    articlePage.createArticle('Delete this article', 'Test Article About', 'Test Article Content', 'Test Article Tags'); 
    cy.contains('Publish Article').click();
    cy.contains('Edit Article').click();
    cy.wait(200);
    articlePage.editArticle('Edited Article Title', 'Edited Article About', 'Edited Article Content', 'Edited Article Tags');
    cy.get('i.ion-close-round').eq(0).click();
    cy.contains('Publish Article').click();
    articlePage.assertEditedArticleVisible('Edited Article Title', 'Edited Article About', 'Edited Article Content', 'Edited Article Tags');
    cy.wait(200);
    articlePage.deleteArticle();
  });

  it('Article title should update successfully after editing', () => {
    articlePage.createArticle('Delete this article', 'Test Article About', 'Test Article Content', 'Test Article Tags'); 
    cy.contains('Publish Article').click();
    cy.contains('Edit Article').click();
    cy.wait(200);
    articlePage.editArticle('Edited Article Title', 'Test Article About', 'Test Article Content', 'Test Article Tags');
    cy.get('i.ion-close-round').eq(0).click();
    cy.contains('Publish Article').click();
    articlePage.assertEditedArticleVisible('Edited Article Title', 'Test Article About', 'Test Article Content', 'test article tags');
    cy.wait(200);
    articlePage.deleteArticle();
  });

  it('Article body content should update successfully after editing', () => {
    articlePage.createArticle('Delete this article', 'Test Article About', 'Test Article Content', 'Test Article Tags'); 
    cy.contains('Publish Article').click();
    cy.contains('Edit Article').click();
    cy.wait(200);
    articlePage.editArticle('Test Article Title', 'Test Article About', 'Edited Article Content', 'Test Article Tags');
    cy.get('i.ion-close-round').eq(0).click();
    cy.contains('Publish Article').click();
    articlePage.assertEditedArticleVisible('Test Article Title', 'Test Article About', 'Edited Article Content', 'test article tags');
    cy.wait(200);
    articlePage.deleteArticle();
  });

  it('Article tags should update successfully after editing', () => {
    articlePage.createArticle('Delete this article', 'Test Article About', 'Test Article Content', 'Test Article Tags'); 
    cy.contains('Publish Article').click();
    cy.contains('Edit Article').click();
    cy.wait(200);
    articlePage.editArticle('Test Article Title', 'Test Article About', 'Test Article Content', 'Edited Article Tags');
    cy.get('i.ion-close-round').eq(0).click();
    cy.contains('Publish Article').click();
    articlePage.assertEditedArticleVisible('Test Article Title', 'Test Article About', 'Test Article Content', 'Edited Article Tags');
    cy.wait(200);
    articlePage.deleteArticle();
  });

});