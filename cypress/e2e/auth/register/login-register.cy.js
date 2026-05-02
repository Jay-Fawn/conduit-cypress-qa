/// <reference types="cypress"/>
import RegistrationPage from "../../../../PageObjects/registerPage";
import LoginPage from "../../../../PageObjects/loginPage";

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