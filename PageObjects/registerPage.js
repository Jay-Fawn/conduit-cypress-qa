class RegistrationPage {
    visit() {
        cy.visit("conduit.bondaracademy.com/register");
    }

    usernameField() {
        return cy.get('[placeholder="Username"]');
    }

    emailField() {
        return cy.get('[placeholder="Email"]');
    }

    passwordField() {
        return cy.get('[placeholder="Password"]');
    }

    
    signUpButton() {
        return cy.contains('button', ' Sign up ');
    }
}

export default new RegistrationPage();  