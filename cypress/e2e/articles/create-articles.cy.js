/// <reference types="cypress" />

import LoginPage from "../../../PageObjects/loginPage";
import ArticlePage from "../../../PageObjects/articleFeed";
const articlePage = new ArticlePage();

describe('Article Creation Validation', () => {
beforeEach(() => {
  LoginPage.LoginUser();
});

  it('Validate user is logged in', () => {
    cy.contains('Cawn').should('be.visible');
    cy.contains('New Article').should('be.visible');
    cy.contains('Settings').should('be.visible');
});

  it('Creating a new article', () => {
    articlePage.createArticle('Delete this article', 'Test Article About', 'Test Article Content', 'Test Article Tags');
    cy.contains('Publish Article').click();
    articlePage.assertCreatedArticleVisible('Delete this article');
    cy.contains('Delete Article').click();
 }); 

 it('user should not be able to create an article with a blank article title', () => {
    articlePage.createArticle('Delete this article', 'Test Article About', 'Test Article Content', 'Test Article Tags');
    cy.get('input[placeholder="Article Title"]').clear();
    cy.contains('Publish Article').click();
    cy.contains("title can't be blank").should('be.visible');
    
 });

 it('user should not be able to create with an empty description field', () => {
    articlePage.createArticle('Delete this article', 'Test Article About', 'Test Article Content', 'Test Article Tags');
    cy.get('input[placeholder="What\'s this article about?"]').clear();
    cy.contains('Publish Article').click();
    cy.contains("description can't be blank").should('be.visible');
 });

 it('user should not be able to create with an empty content field', () => {
    articlePage.createArticle('Delete this article', 'Test Article About', 'Test Article Content', 'Test Article Tags');
    cy.get('textarea[placeholder="Write your article (in markdown)"]').clear();
    cy.contains('Publish Article').click();
    cy.contains("body can't be blank").should('be.visible');
 });

 it('Published article should display the correct title after creation', () => {
    articlePage.createArticle('Published Article Test', 'Test Article About', 'Test Article Content', 'Test Article Tags');
    cy.contains('Publish Article').click();
    cy.contains('Published Article Test').should('be.visible');
    articlePage.deleteArticle();
 });

 it('Published article should display the correct body content after creation', () => {
    articlePage.createArticle('Published Article Test', 'whats this article about?', 'This is a test article body', 'This is a tag');
    cy.contains('Publish Article').click();
    cy.contains('This is a test article body').should('be.visible');
    articlePage.deleteArticle();
 });

 it('Published article should display the correct tags after creation', () => {
    articlePage.createArticle('Published Article Test', 'whats this article about?', 'This is a test article body', 'This is a tag');
    cy.contains('Publish Article').click();
    cy.contains('This is a tag').should('be.visible');
    articlePage.deleteArticle();
 });

 it('Edit article and Delete article options should be visible after successful creation', () => {
    articlePage.createArticle('Published Article Test', 'whats this article about?', 'This is a test article body', 'This is a tag');
    cy.contains('Publish Article').click();
    cy.contains('Edit Article').should('be.visible');
    cy.contains('Delete Article').should('be.visible');
    articlePage.deleteArticle();
 });

});
