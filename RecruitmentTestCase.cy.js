import RecruitmentPage from './Pages/RecruitmentPage'
import LoginPage from './Pages/LoginPage'

const recruitmentPage = new RecruitmentPage()
const loginPage = new LoginPage()

Cypress.on('uncaught:exception', (err) => {
    if (err.message.includes('Request failed with status code 500')) {
        return false
    }
})

describe('Recruitment Test', () => {
    beforeEach(() => {
        loginPage.visitLogin()

        loginPage.fieldUsername('Admin')
        loginPage.fieldPassword('admin123')
        loginPage.submitLogin()

        cy.url().should('include', '/dashboard/index')
    })

    it('TC-RCRT-001 - Mengakes halaman Recruitment dari halaman Dashboard', () => {
        recruitmentPage.menuRecruitment()

        cy.contains('Recruitment').should('be.visible')
    })

    it('TC-RCRT-002 - Menambahkan data pelamar baru dengan data valid', () => {
        recruitmentPage.visitRecruitment()
        
        recruitmentPage.addCandidates()

        recruitmentPage.inputFirstName('Lionel')
        recruitmentPage.inputMiddleName('Andress')
        recruitmentPage.inputLastName('Messi')
        recruitmentPage.inputVacancy('QA Lead')
        recruitmentPage.inputEmail('lionelmessi@mail.com')
        recruitmentPage.inputContact('081234567890')
        recruitmentPage.uploadResume('Test File.pdf')
        recruitmentPage.checkCheckbox()
        recruitmentPage.saveCandidates()

        recruitmentPage.toastMessageAlert('Successfully Saved')
        recruitmentPage.applicantStatus('Application Initiated')
    })

    it('TC-RCRT-003 - Menambahkan data pelamar baru tanpa mengisi field mandatory (First & Last Name, Email)', () => {
        recruitmentPage.visitRecruitment()
        
        recruitmentPage.addCandidates()
        recruitmentPage.saveCandidates()

        cy.contains('Required').should('be.visible')
    })

    it('TC-RCRT-004 - Menambahkan data pelamar baru dengan email tidak valid', () => {
        recruitmentPage.visitRecruitment()
        
        recruitmentPage.addCandidates()

        recruitmentPage.inputFirstName('Lionel')
        recruitmentPage.inputMiddleName('Andress')
        recruitmentPage.inputLastName('Messi')
        recruitmentPage.inputVacancy('QA Lead')
        recruitmentPage.inputEmail('lionelmessimail.com')
        recruitmentPage.inputContact('081234567890')
        recruitmentPage.checkCheckbox()
        recruitmentPage.saveCandidates()

        cy.contains('Expected format: admin@example.com').should('be.visible')
    })

    it('TC-RCRT-005 - Menambahkan data pelamar baru dengan mengunggah dokumen dengan tipe berformat png', () => {
        recruitmentPage.visitRecruitment()
        
        recruitmentPage.addCandidates()

        recruitmentPage.inputFirstName('Lionel')
        recruitmentPage.inputMiddleName('Andress')
        recruitmentPage.inputLastName('Messi')
        recruitmentPage.inputVacancy('QA Lead')
        recruitmentPage.inputEmail('lionelmessi@mail.com')
        recruitmentPage.inputContact('081234567890')
        recruitmentPage.uploadResume('Test File.png')

        cy.contains('File type not allowed').should('be.visible')
    })

    it('TC-RCRT-006 - Menambahkan data pelamar baru dengan mengunggah dokumen dengan tipe berformat png', () => {
        recruitmentPage.visitRecruitment()
        
        recruitmentPage.addCandidates()

        recruitmentPage.inputFirstName('Lionel')
        recruitmentPage.inputMiddleName('Andress')
        recruitmentPage.inputLastName('Messi')
        recruitmentPage.inputVacancy('QA Lead')
        recruitmentPage.inputEmail('lionelmessi@mail.com')
        recruitmentPage.inputContact('081234567890')
        recruitmentPage.uploadResume('Test File diatas 1mb.pdf')

        cy.contains('Attachment Size Exceeded').should('be.visible')
    })

    it('TC-RCRT-007 - Mengubah status pelamar menjadi shortlisted', () => {
        recruitmentPage.visitRecruitment()
        
        recruitmentPage.viewCandidate('Application Initiated')
        recruitmentPage.shortlistCandidates()

        recruitmentPage.inputNotes('Pengalaman pelamar sesuai dengan yang perusahaan cari')
        recruitmentPage.saveShortlistedUpdate()

        recruitmentPage.toastMessageAlert('Successfully Updated')
        recruitmentPage.applicantStatus('Shortlisted')
    })

    it('TC-RCRT-008 - Menolak proses lamaran salah satu data pelamar', () => {
        recruitmentPage.visitRecruitment()
        
        recruitmentPage.viewCandidate('Application Initiated')
        recruitmentPage.rejectCandidates()

        recruitmentPage.inputNotes('Pengalaman pelamar kurang sesuai dengan yang perusahaan cari')
        recruitmentPage.saveRejectedUpdate()

        recruitmentPage.toastMessageAlert('Successfully Updated')
        recruitmentPage.applicantStatus('Rejected')
    })
})