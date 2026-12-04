import DirectoryPage from './Pages/DirectoryPage'
import LoginPage from './Pages/LoginPage'

const directoryPage = new DirectoryPage()
const loginPage = new LoginPage()

describe('Directory Test', () => {
    beforeEach(() => {
        loginPage.visitLogin()

        loginPage.fieldUsername('Admin')
        loginPage.fieldPassword('admin123')
        loginPage.submitLogin()

        cy.url().should('include', '/dashboard/index')
    })

    it('TC-DIR-001 - Mengakes halaman Directory dari halaman Dashboard', () => {

        directoryPage.menuDirectory()

        cy.contains('Directory').should('be.visible')
    })

    it('TC-DIR-002 - Melihat detail karyawan', () => {
        directoryPage.visitDirectory()

        directoryPage.selectEmployee(1)

        cy.get(directoryPage.employeeDetail).should('be.visible')
    })

    it('TC-DIR-003 - Pencarian berdasarkan nama karyawan', () => {
        directoryPage.visitDirectory()

        directoryPage.searchEmployeeName('Peter ')
        directoryPage.selectEmployeeName('Peter Mac Anderson')
        directoryPage.submitSearchAndWait()

        directoryPage.searchResultName('Peter Mac Anderson')
    })

    it('TC-DIR-004 - Pencarian berdasarkan nama karyawan tidak valid', () => {
        directoryPage.visitDirectory()

        directoryPage.searchEmployeeName('Daffa Toldo')
        directoryPage.submitSearch()

        cy.contains('Invalid').should('be.visible')
    })

    it('TC-DIR-005 - Pencarian berdasarkan nama pekerjaan', () => {
        directoryPage.visitDirectory()

        directoryPage.searchEmployeeJobTitle('Chief Financial Officer')
        directoryPage.submitSearchAndWait()

        directoryPage.searchResultJobTitle('Chief Financial Officer')
    })

    it('TC-DIR-006 - Pencarian berdasarkan lokasi', () => {
        directoryPage.visitDirectory()

        directoryPage.searchEmployeeLocation('New York Sales Office')
        directoryPage.submitSearchAndWait()

        directoryPage.searchResultLocation('New York Sales Office')
    })

    it('TC-DIR-007 - Pencarian kombinasi nama, job title, dan location', () => {
        directoryPage.visitDirectory()
        
        directoryPage.searchEmployeeName('Peter ')
        directoryPage.selectEmployeeName('Peter Mac Anderson')
        directoryPage.searchEmployeeJobTitle('Chief Financial Officer')
        directoryPage.submitSearchAndWait()
        directoryPage.searchEmployeeLocation('New York Sales Office')
        directoryPage.submitSearchAndWait()

        directoryPage.searchResultCombination('Peter Mac Anderson', 'Chief Financial Officer', 'New York Sales Office')
    })

    it('TC-DIR-008 - Pencarian dengan kombinasi data tidak valid', () => {
        directoryPage.visitDirectory()
        
        directoryPage.searchEmployeeName('Peter ')
        directoryPage.selectEmployeeName('Peter Mac Anderson')
        directoryPage.searchEmployeeJobTitle('Content Specialist')
        directoryPage.submitSearchAndWait()
        directoryPage.searchEmployeeLocation('New York Sales Office')
        directoryPage.submitSearchAndWait()

        directoryPage.toastMessageAlert('No Records Found')
    })
})