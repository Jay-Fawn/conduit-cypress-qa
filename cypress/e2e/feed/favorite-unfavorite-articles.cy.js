/// <reference types="cypress" />
import LoginPage from "../../../PageObjects/loginPage";
import FavoriteArticles from "../../../PageObjects/favoriteArticles";
import ArticlePage from "../../../PageObjects/articleFeed";
const articlePage = new ArticlePage();
const favoriteArticles = new FavoriteArticles();

describe('Favorite Article Validation', () => {
  beforeEach(() => {
  LoginPage.LoginUser();
  });
  
  it('should be able to favorite and unfavorite an article', () => {
    articlePage.clickArticle();
    articlePage.clickFavoriteButton();
    articlePage.clickUnfavoriteButton();
    cy.wait(500);
    cy.contains('Favorite Article').should('be.visible');
  });

  it('should show the correct favorite count after favoriting an article', () => {
    cy.get('i.ion-heart').first().click();
    cy.get('.article-preview').eq(0).should('contain', '1960');
  });

  it('should show the correct favorite count after unfavoriting an article', () => {
    cy.get('i.ion-heart').first().click();
    cy.get('.article-preview').eq(0).should('contain', '1959');
  });

  it('Favoriting from the feed should be reflected in the article page', () => {
    cy.get('i.ion-heart').first().click();
    articlePage.clickArticle();
    cy.get('app-favorite-button').contains('1960').should('be.visible');
  });

  it('Unfavoriting from the feed should be reflected in the article page', () => {
    cy.get('i.ion-heart').first().click();
    articlePage.clickArticle();
    cy.get('app-favorite-button').contains('1959').should('be.visible');
  });

})