
class FavoriteArticles {
     clickArticle() {
        cy.contains('h1', 'Discover Bondar Academy: Your Gateway to Efficient Learning').click();
    }

    clickFavoriteButton() {
        cy.get('app-favorite-button').contains('Favorite Article').click();
    }

    clickUnfavoriteButton() {
        cy.get('app-favorite-button').contains('Unfavorite Article').click();
    }
}

export default FavoriteArticles;
