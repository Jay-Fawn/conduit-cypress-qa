/// <reference types="cypress" />

import LoginPage from "../../../PageObjects/loginPage";
import ArticlePage from "../../../PageObjects/articleFeed";
const articlePage = new ArticlePage();

describe('Article Deletion Validation', () => {
    beforeEach(() => {
        LoginPage.LoginUser();
    });

    it('User should be able to delete an article they created', () => {
      articlePage.createArticle('Delete this article', 'Test Article About', 'Test Article Content', 'Test Article Tags');
      cy.contains('Publish Article').click();
      articlePage.deleteArticle();
      articlePage.assertArticleDeletion('Delete this article');
   });
    
    it('User should be able to access the Delete Article option on an article they created', () => {
        articlePage.createArticle('Delete this article', 'Test Article About', 'Test Article Content', 'Test Article Tags');
        cy.contains('Publish Article').click();
        cy.contains('Delete Article').should('be.visible');
   });

    it('Deleted article should no longer appear in the users profile article list', () => {
       cy.contains('Cawn').click();
       cy.contains('Delete this article').click();
       articlePage.deleteArticle();
       articlePage.assertArticleDeletion('Delete this article');
   });

});
