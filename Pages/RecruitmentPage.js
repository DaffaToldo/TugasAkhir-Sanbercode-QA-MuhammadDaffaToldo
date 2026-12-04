class RecruitmentPage {
    sidebarMenu = '.oxd-sidepanel-body'
    addButton= '.orangehrm-header-container > .oxd-button'
    fieldFirstName= 'input[name="firstName"]'
    fieldMiddleName= 'input[name="middleName"]'
    fieldLastName= 'input[name="lastName"]'
    fieldVacancy= '.oxd-select-text'
    dropdownVacancy= '.oxd-select-dropdown --postion-bottom'

    menuRecruitment() {
        cy.get(this.sidebarMenu).contains('Recruitment').click()
    }

    visitRecruitment() {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates')
    }

    addApplicant() {
        cy.get(this.addButton).click()
    }

    inputFirstName(firstName) {
        cy.get(this.fieldFirstName).type(firstName)
    }

    inputMiddleName(middleName) {
        cy.get(this.fieldMiddleName).type(middleName)
    }

    inputLastName(lastName) {
        cy.get(this.fieldLastName).type(lastName)
    }

    selectVacancy(vacancy) {
        cy.get(this.dropdownVacancy).contains(vacancy).click()
    }
}    
export default RecruitmentPage
