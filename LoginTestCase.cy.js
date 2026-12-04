import LoginPage from './Pages/LoginPage'

const loginPage = new LoginPage()

describe('Login Test', () => {
    it('TC-LGN-001 - Login dengan username dan password valid', () => {
        loginPage.visitLogin()

        loginPage.fieldUsername('Admin')
        loginPage.fieldPassword('admin123')
        loginPage.submitLogin()

        cy.url().should('include', '/dashboard/index')
        cy.contains('Dashboard').should('be.visible')
    })

    it('TC-LGN-002 - Login dengan password salah dan akses halaman reset password', function() {
        loginPage.visitLogin()

        loginPage.fieldUsername('Admin')
        loginPage.fieldPassword('admin12345')
        loginPage.submitLogin()

        cy.contains('Invalid credentials').should('be.visible')

        loginPage.forgotPassword()
        cy.contains('Reset Password').should('be.visible')
    })

     it('TC-LGN-003 - Login dengan username tidak terdaftar', function() {
        loginPage.visitLogin()

        loginPage.fieldUsername('AdminDaffa')
        loginPage.fieldPassword('admin123')
        loginPage.submitLogin()

        cy.contains('Invalid credentials').should('be.visible')
    })

     it('TC-LGN-004 - Login dengan username dan password kosong', function() {
        loginPage.visitLogin()

        loginPage.submitLogin()

        cy.get(loginPage.alertField).should('have.length', 2).and('contain', 'Required')
    })

    it('TC-LGN-005 - Login dengan username terisi dan password kosong', function() {
        loginPage.visitLogin()

        loginPage.fieldUsername('Admin')
        loginPage.submitLogin()

        cy.get(loginPage.alertField).should('contain', 'Required')
    })

    it('TC-LGN-006 - Username dengan spasi di awal/akhir', function() {
        loginPage.visitLogin()

        loginPage.fieldUsername(' Admin ')
        loginPage.fieldPassword('admin123')
        loginPage.submitLogin()

        cy.contains('Invalid credentials').should('be.visible')
    })

    it('TC-LGN-007 - Masuk ke halaman dashboard tanpa login dengan menggunakan url', function() {
        loginPage.visitDashboard()

        cy.url().should('include', '/auth/login')
        cy.get(loginPage.usernameInput).should('be.visible')
    })

    it('TC-LGN-008 - Cek session login setelah logout dengan button back browser', function() {
        Cypress.on('uncaught:exception', (err, runnable) => {
        return false})

        loginPage.visitLogin()

        loginPage.fieldUsername('Admin')
        loginPage.fieldPassword('admin123')
        loginPage.submitLogin()

        loginPage.Profile()
        loginPage.logout()
            
        cy.url().should('include', '/auth/login')
        cy.get(loginPage.usernameInput).should('be.visible')

        cy.go('back')
        cy.url().should('include', '/auth/login')
        cy.get(loginPage.usernameInput).should('be.visible')
    })
})
