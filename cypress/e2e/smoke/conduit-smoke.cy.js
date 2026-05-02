/// <reference types="cypress" />
import RegistrationPage from "../../../PageObjects/registerPage";
import LoginPage from "../../../PageObjects/loginPage";
import ArticlePage from "../../../PageObjects/articleFeed";
const articlePage = new ArticlePage();

describe('Validate Registration Page', () => {
 it('should show errors when user tries to register with existing email and username', () => {
   RegistrationPage.visit()
   RegistrationPage.usernameField().click().type('testuser')
   RegistrationPage.emailField().click().type('testuser@gmail.com')
   RegistrationPage.passwordField().click().type('testpassword')
   RegistrationPage.signUpButton().click()
   cy.get('ul.error-messages').should('contain', 'email has already been taken')
   cy.get('ul.error-messages').should('contain', 'username has already been taken')
  })

 it('Register with a username under 3 characters', () => {
    RegistrationPage.visit()
    RegistrationPage.usernameField().click().type('ab')
    RegistrationPage.emailField().click().type('testuser@gmail.com')
    RegistrationPage.passwordField().click().type('testpassword')
    RegistrationPage.signUpButton().click()
    cy.get('ul.error-messages').should('contain', 'username is too short (minimum is 3 characters)')
  })

 it('Register with a username over 20 characters', () => {
    RegistrationPage.visit()
    RegistrationPage.usernameField().click().type('testuser12345678901234567890')
    RegistrationPage.emailField().click().type('testuser@gmail.com')
    RegistrationPage.passwordField().click().type('testpassword')
    RegistrationPage.signUpButton().click()
    cy.get('ul.error-messages').should('contain', 'username is too long (maximum is 20 characters)')
  })

 it('Register with a password over 20 characters', () => {
    RegistrationPage.visit()
    RegistrationPage.usernameField().click().type('testuser')
    RegistrationPage.emailField().click().type('testuser@gmail.com')
    RegistrationPage.passwordField().click().type('testpassword12345678901234567890')
    RegistrationPage.signUpButton().click()
    cy.get('ul.error-messages').should('contain', 'password is too long (maximum is 20 characters)')
  })

 it('Register with a password under 8 characters', () => {
    RegistrationPage.visit()
    RegistrationPage.usernameField().click().type('testuser')
    RegistrationPage.emailField().click().type('testuser@gmail.com')
    RegistrationPage.passwordField().click().type('test')
    RegistrationPage.signUpButton().click()
    cy.get('ul.error-messages').should('contain', 'password is too short (minimum is 8 characters)')
  })

 it('Register with an invalid email format', () => {
    RegistrationPage.visit()
    RegistrationPage.usernameField().click().type('testuser')
    RegistrationPage.emailField().click().type('testuser')
    RegistrationPage.passwordField().click().type('testpassword')
    RegistrationPage.signUpButton().click()
    cy.get('ul.error-messages').should('contain', 'email is invalid')
  })

})

describe('Login Validation', () => {
 it('should login with valid credentials', () => {
    LoginPage.LoginUser();
    cy.get('ul.error-messages').should('not.exist');
  });

 it('should prevent login when password is incorrect', () => {
    LoginPage.visit();
    LoginPage.emailField().click().type('jaguilar66249@gmail.com');
    LoginPage.passwordField().click().type('wrongpassword');
    LoginPage.loginButton().click();
    cy.get('ul.error-messages').should('contain', 'email or password is invalid');
  });

 it('should prevent login when email is incorrect', () => {
    LoginPage.visit();
    LoginPage.emailField().click().type('wrongemail@gmail.com');
    LoginPage.passwordField().click().type('test2091');
    LoginPage.loginButton().click();
    cy.get('ul.error-messages').should('contain', 'email or password is invalid');
  });

 it('should prevent login when both email and password are incorrect', () => {
    LoginPage.visit();
    LoginPage.emailField().click().type('wrongemail@gmail.com');
    LoginPage.passwordField().click().type('wrongpassword');
    LoginPage.loginButton().click();
    cy.get('ul.error-messages').should('contain', 'email or password is invalid');
  });

})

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

describe('Comments Validation', () => {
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
