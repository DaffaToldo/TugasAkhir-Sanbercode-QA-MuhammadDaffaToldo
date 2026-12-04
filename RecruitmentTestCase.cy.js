import RecruitmentPage from './Pages/RecruitmentPage'
import LoginPage from './Pages/LoginPage'

const recruitmentPage = new RecruitmentPage()
const loginPage = new LoginPage()

describe('Recruitment Test', () => {
    beforeEach(() => {
        loginPage.visitLogin()

        loginPage.fieldUsername('Admin')
        loginPage.fieldPassword('admin123')
        loginPage.submitLogin()

        cy.url().should('include', '/dashboard/index')
    })
    // it('TC-REC-001 - Mengakes halaman Recruitment dari halaman Dashboard', () => {
    //     recruitmentPage.menuRecruitment()

    //     cy.contains('Recruitment').should('be.visible')
    // })

    it('TC-REC-002 - Menambahkan data pelamar baru dengan data valid', () => {
        recruitmentPage.visitRecruitment()
        
        recruitmentPage.addApplicant()

        recruitmentPage.inputFirstName('Lionel')
        recruitmentPage.inputMiddleName('Andress')
        recruitmentPage.inputLastName('Messi')
        recruitmentPage.selectVacancy('QA Lead')
    })

})