class LoginPage {
    usernameInput = 'input[name="username"]'
    passwordInput = 'input[name="password"]'
    loginButton = 'button[type="submit"]'
    forgotPasswordLink = '.orangehrm-login-forgot'
    alertField = '.oxd-input-field-error-message'
    profileMenu = '.oxd-userdropdown-tab'
    logoutButton = '.oxd-userdropdown-link'

    visitLogin() {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    }

    visitDashboard() {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
    }

    fieldUsername(username) {
        cy.get(this.usernameInput).type(username)
    }

    fieldPassword(password) {
        cy.get(this.passwordInput).type(password).should('have.attr', 'type', 'password')
    }

    submitLogin() {
        cy.get(this.loginButton).click()
    }

    forgotPassword() {
        cy.get(this.forgotPasswordLink).click()
    }

    Profile() {
        cy.get(this.profileMenu).click()
    }

    logout() {
        cy.get(this.logoutButton).contains('Logout').click()
    }
}

export default LoginPage
