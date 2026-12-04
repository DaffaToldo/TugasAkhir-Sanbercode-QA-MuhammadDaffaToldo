class RecruitmentPage {
    sidebarMenu = '.oxd-sidepanel-body'
    addButton = 'button[type="button"]'
    candidatesDetailButton = '.oxd-table-cell-action-space .bi-eye-fill'
    toastMessage = '.oxd-toast'
    recruitmentStatus = '.orangehrm-recruitment-status'

    //add
    inputGroup = '.oxd-input-group'
    selectDropdownInput = '.oxd-select-text'
    inputCheckbox = '.oxd-checkbox-input'
    saveButton= 'button[type="submit"]'

    //add name
    fieldFirstName = 'input[name="firstName"]'
    fieldMiddleName = 'input[name="middleName"]'
    fieldLastName = 'input[name="lastName"]'

    //add vacanvy
    selectVacancy = '.oxd-select-dropdown'
    
    //add resume
    documentFolder = 'e2e/TugasAkhir-QA-DaffaToldo/Document Test'

    //add notes
    textareaNotes = '.oxd-textarea'

    //view detail page
    shortlistButton = 'button.oxd-button--success'
    rejectButton = 'button.oxd-button--danger'
    updateStatusButton = '.oxd-button--secondary'

    menuRecruitment() {
        cy.get(this.sidebarMenu).contains('Recruitment').click()
    }

    visitRecruitment() {
        // cy.intercept('GET', '**/api/v2/recruitment/candidates*').as('initialCandidates')
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates')
        // cy.wait('@initialCandidates')
        // cy.get('.oxd-table-body .oxd-table-card').should('have.length.greaterThan', 0)
    }

    addCandidates() {
        cy.contains(this.addButton, ' Add').click()
    }

    saveCandidates() {
        cy.get(this.saveButton).click()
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

    inputVacancy(vacancy) {
        cy.contains(this.inputGroup, 'Vacancy').find(this.selectDropdownInput).click()
        cy.get(this.selectVacancy).contains(vacancy).click()
    }

    inputEmail(email){
        cy.contains(this.inputGroup, 'Email').type(email)
    }

    inputContact(contact){
        cy.contains(this.inputGroup, 'Contact Number').type(contact)
    }

    checkCheckbox(){
        cy.get(this.inputCheckbox).click()
    }

    toastMessageAlert(text) {
        cy.get(this.toastMessage).should('be.visible').and('contain.text', text)
    }

    applicantStatus(status){
        cy.get('.oxd-loading-spinner').should('not.exist')
        cy.get(this.recruitmentStatus).contains(status)
    }

    uploadResume(fileName){
        cy.get('input[type="file"]').selectFile(`${this.documentFolder}/${fileName}`, { force: true })
    }

    viewCandidate(status) {
        cy.get('.oxd-table-body .oxd-table-card').should('have.length.greaterThan', 0)
        cy.get('.oxd-table-body .oxd-table-card').filter(`:contains("${status}")`).first().find(this.candidatesDetailButton).first().click()
    }

    shortlistCandidates(){
        cy.url().should('include', '/recruitment/addCandidate/')
        cy.get('.oxd-loading-spinner').should('not.exist')
        cy.get(this.shortlistButton).click()
    }

    rejectCandidates(){
        cy.url().should('include', '/recruitment/addCandidate/')
        cy.get('.oxd-loading-spinner').should('not.exist')
        cy.get(this.rejectButton).click()
    }

    inputNotes(notes){
        cy.get(this.textareaNotes).type(notes)
    }

    saveShortlistedUpdate() {
        cy.intercept('PUT', '**/recruitment/candidates/*/shortlist').as('shortlist')
        cy.get(this.updateStatusButton).click()
        cy.wait('@shortlist').then(({ request, response }) => {
            cy.log('REQ: ' + JSON.stringify(request.body))
            cy.log('RES: ' + JSON.stringify(response.body))
        })
    }
    
    saveRejectedUpdate() {
        cy.intercept('PUT', '**/recruitment/candidates/*/reject').as('reject')
        cy.get(this.updateStatusButton).click()
        cy.wait('@reject').then(({ request, response }) => {
            cy.log('REQ: ' + JSON.stringify(request.body))
            cy.log('RES: ' + JSON.stringify(response.body))
        })
    }
} 

export default RecruitmentPage
