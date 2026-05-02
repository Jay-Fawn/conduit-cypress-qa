class ArticlePage {
    ////////////////////////////////////
    ///// Article feed methods /////
    ////////////////////////////////////
    clickArticle() {
        cy.contains('h1', 'Discover Bondar Academy: Your Gateway to Efficient Learning').click();
    }

    clickFavoriteButton() {
        cy.get('app-favorite-button').contains('Favorite Article').click();
    }

    clickUnfavoriteButton() {
        cy.get('app-favorite-button').contains('Unfavorite Article').click();
    }

    ////////////////////////////////////
    ///// Comment methods /////
    ////////////////////////////////////
    addComment(comment) {
        cy.get('app-article-page').find('textarea').type(comment);
        cy.get('app-article-page').find('button').contains('Post Comment').click();
    }

    deleteComment() {
        cy.get('.card-footer').find('i.ion-trash-a').click();
    }

    assertCommentDeleted(comment) {
        cy.contains(comment).should('not.exist');
    }

    assertCommentVisible(comment) {
        cy.contains(comment).should('be.visible');
    }

    commentsInputField() {
        return cy.get('textarea[placeholder="Write a comment..."]')
    }

    ////////////////////////////////////
    ///// Article CRUD methods /////
    ////////////////////////////////////
    createArticle(title, about, content, tags ) {
        cy.contains('New Article').click();
        cy.get('input[placeholder="Article Title"]').type(title);
        cy.get('input[placeholder="What\'s this article about?"]').type(about);
        cy.get('textarea[placeholder="Write your article (in markdown)"]').type(content);
        cy.get('input[placeholder="Enter tags"]').type(tags);
    }


    deleteArticle() {
        cy.contains('Delete Article').click();
    }

    editArticle(editedTitle, editedAbout, editedContent, editedTags) {
        cy.get('input[placeholder="Article Title"]').click().clear().type(editedTitle);
        cy.get('input[placeholder="What\'s this article about?"]').click().clear().type(editedAbout);
        cy.get('textarea[placeholder="Write your article (in markdown)"]').click().clear().type(editedContent);
        cy.get('input[placeholder="Enter tags"]').click().clear().type(editedTags);
    }

    ////////////////////////////////////
    ///// Comment Assertions /////
    ////////////////////////////////////
    assertCommentDeleted(comment) {
        cy.contains(comment).should('not.exist');
    }

    assertCommentVisible(comment) {
        cy.contains(comment).should('be.visible');
    }

    ////////////////////////////////////
    ///// Article Assertions /////
    ////////////////////////////////////
    assertCreatedArticleVisible(title) {
        
        cy.contains(title).should('be.visible'); 
        cy.contains('Edit Article').should('be.visible');
        cy.contains('Delete Article').should('be.visible');
    }

    assertArticleDeletion(title) {
        cy.contains(title).should('not.exist');
        cy.contains('Edit Article').should('not.exist');
        cy.contains('Delete Article').should('not.exist');
    }

    assertEditedArticleVisible(title, about, content, tags) {
        cy.contains(title).should('be.visible');
        cy.contains(about).should('not.exist');
        cy.contains(content).should('be.visible');
        cy.contains(tags).should('be.visible');
    }

}



/////////////////////////////////////////////////////////////////////////////////////////////////////
export default ArticlePage; 