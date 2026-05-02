class LoginPage {

    LoginUser() {
        cy.visit("conduit.bondaracademy.com/login");
        cy.get('[placeholder="Email"]').type('jaguilar66249@gmail.com');
        cy.get('[placeholder="Password"]').type('test2091');
        cy.contains('button', ' Sign in ').click();
    }

    visit() {
        cy.visit("conduit.bondaracademy.com/login");
    }

    emailField() {
        return cy.get('[placeholder="Email"]');
    }

    passwordField() {
        return cy.get('[placeholder="Password"]');
    }

    loginButton() {
        return cy.contains('button', ' Sign in ');
    }
}

export default new LoginPage();
 