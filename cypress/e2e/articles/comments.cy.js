/// <reference types="cypress" />

import LoginPage from "../../../PageObjects/loginPage";
import ArticlePage from "../../../PageObjects/articleFeed";
const articlePage = new ArticlePage();

describe('Comment Functionality', () => {
   beforeEach(() => {
  LoginPage.LoginUser();
   });

    it('user should be able to add multiple comments to the same article', () => {
    articlePage.clickArticle();
    articlePage.addComment('This is a test comment 1');
    cy.wait(500);
    articlePage.addComment('This is a test comment 2');
    articlePage.assertCommentVisible('This is a test comment 1');
    articlePage.assertCommentVisible('This is a test comment 2');
        for (let i = 1; i > -1; i--) {
    cy.get('.card-footer').find('i.ion-trash-a').eq(i).click();
    }
    articlePage.assertCommentDeleted('This is a test comment 1');
    articlePage.assertCommentDeleted('This is a test comment 2');
  })

 it('user should be able to comment on an article', () => {
    articlePage.clickArticle();
    articlePage.addComment('This is a test comment');
    articlePage.assertCommentVisible('This is a test comment');
  });

it('user should be able to delete a comment from article', () => {
    articlePage.clickArticle();
    articlePage.assertCommentVisible('This is a test comment'); 
    articlePage.deleteComment();
    articlePage.assertCommentDeleted('This is a test comment');
  });

it('user should be able to delete multiple comments', () => {
    articlePage.clickArticle();
    articlePage.addComment('This is a test comment 1');
    cy.wait(500);
    articlePage.addComment('This is a test comment 2');
      for (let i = 1; i > -1; i--) {
    cy.get('.card-footer').find('i.ion-trash-a').eq(i).click();
    }
    articlePage.assertCommentDeleted('This is a test comment 1');
    articlePage.assertCommentDeleted('This is a test comment 2');
  });

 it('Comment input field should clear after successful submission', () => {
   articlePage.clickArticle();
   articlePage.addComment('This is a test comment');
   articlePage.commentsInputField().should('be.empty');
  });

 it('Comments should display in the order they were posted', () => {
    articlePage.clickArticle();
    articlePage.deleteComment();
    articlePage.addComment('This is a test comment 1');
    cy.wait(500);
    articlePage.addComment('This is a test comment 2');
    articlePage.assertCommentVisible('This is a test comment 1');
    articlePage.assertCommentVisible('This is a test comment 2');

    for (let i = 1; i > -1; i--) {
    cy.get('.card-footer').find('i.ion-trash-a').eq(i).click();
    }

    articlePage.assertCommentDeleted('This is a test comment 1');
    articlePage.assertCommentDeleted('This is a test comment 2');

 })

 it('Deleted comment should be removed from the article page immediately', () => {
   articlePage.clickArticle();
   articlePage.addComment('This is a test comment');
   articlePage.deleteComment();
   articlePage.assertCommentDeleted('This is a test comment');
 });

 it('user should not be able to submit empty comment', () => {
   articlePage.clickArticle();
   cy.contains('Post Comment').click();
   cy.contains("body can't be blank").should('be.visible');

 });
});