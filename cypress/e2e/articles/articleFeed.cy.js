/// <reference types="cypress" /> 

import LoginPage from "../../../PageObjects/loginPage";
import ArticlePage from "../../../PageObjects/articleFeed";
const articlePage = new ArticlePage();

describe('Article Feed Validation', () => {
   beforeEach(() => {
      LoginPage.LoginUser();
   })

 it('User should be able to view article previews in the Global Feed', () => {
    cy.contains('.article-preview', 'Discover Bondar Academy: Your Gateway to Efficient Learning').should('be.visible');
    cy.contains('.article-preview', 'The value of pre-recorded video classes. The most efficient approach to tranfer the knowledge').should('be.visible');
 })

 it('Logged-in user should be able to view "Your Feed"', () => {
    cy.contains('Your Feed').click();
    cy.get('.article-preview').should('have.text', 'No articles are here... yet.');
    cy.contains('Global Feed').click();
    cy.contains('.article-preview', 'Discover Bondar Academy: Your Gateway to Efficient Learning').should('be.visible');
    cy.contains('.article-preview', 'The value of pre-recorded video classes. The most efficient approach to tranfer the knowledge').should('be.visible');
 })

 it('Logged-in user should be able to switch between Global Feed and Your Feed', () => {
    cy.contains('Your Feed').click();
    cy.get('.article-preview').should('have.text', 'No articles are here... yet.');
    cy.contains('Global Feed').click();
    cy.contains('.article-preview', 'Discover Bondar Academy: Your Gateway to Efficient Learning').should('be.visible');
    cy.contains('.article-preview', 'The value of pre-recorded video classes. The most efficient approach to tranfer the knowledge').should('be.visible');
 })

 it('user should be able to open an article from the Global Feed', () => {
    cy.contains('.article-preview', 'Discover Bondar Academy: Your Gateway to Efficient Learning').click();
    cy.contains('Follow Artem Bondar').should('be.visible');
    cy.contains('Favorite Article').should('be.visible');
 })

 it('article preview should display the correct author name', () => {
    cy.contains('.article-preview', 'Discover Bondar Academy: Your Gateway to Efficient Learning').click();
    cy.get('.author').should('contain', 'Artem Bondar');
 })

 it('article preview should display the correct tag information', () => {
    cy.get('.article-preview').contains('qa career').should('be.visible');
    cy.get('.article-preview').contains('Bondar Academy').should('be.visible');
    cy.get('.article-preview').contains('QA Skills').should('be.visible');
    cy.get('.article-preview').contains('Value-Focused').should('be.visible');
    cy.contains('.article-preview', 'Discover Bondar Academy: Your Gateway to Efficient Learning').click();
    cy.get('.tag-pill').should('contain', 'qa career');
    cy.get('.tag-pill').should('contain', 'Bondar Academy');
    cy.get('.tag-pill').should('contain', 'QA Skills');
    cy.get('.tag-pill').should('contain', 'Value-Focused');
 })

    it('User should be able to open the author profile from the article feed', () => {
    cy.get('.article-preview').should('contain', 'Discover Bondar Academy: Your Gateway to Efficient Learning');
    cy.get('.author').eq(0).click();
    cy.url().should('include', 'https://conduit.bondaracademy.com/profile/Artem');
 })

 it('user should be able to return to a usable feed after navigating back from an article page', () => {
    cy.contains('.article-preview', 'Discover Bondar Academy: Your Gateway to Efficient Learning').click();
    cy.go('back');
    cy.contains('Global Feed').should('be.visible');
 })

})