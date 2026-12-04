class DirectoryPage {
    sidebarMenu = '.oxd-sidepanel-body'
    employeeCard = '.orangehrm-directory-card'
    employeeDetail= '.orangehrm-corporate-directory-sidebar'
    
    //search
    inputGroup = '.oxd-input-group'
    selectDropdownInput = '.oxd-select-text'
    //name
    inputName= '.oxd-autocomplete-text-input'
    selectNameSuggestion= '.oxd-autocomplete-dropdown'
    employeeName= '.orangehrm-directory-card-header'
    //job
    selectJobTitle = '.oxd-select-dropdown'
    employeeJobTitle = '.orangehrm-directory-card-subtitle'
    //location
    selectLocation = '.oxd-select-dropdown'
    employeeLocation = '.orangehrm-directory-card-body'

    searchButton= 'button[type="submit"]'
    toastMessage= '.oxd-toast'
    

    menuDirectory() {
        cy.get(this.sidebarMenu).contains('Directory').click()
    }
    visitDirectory() {
        cy.intercept('GET', '**/api/v2/directory/employees*').as('initialEmployees')
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/directory/viewDirectory')
        cy.wait('@initialEmployees')
        cy.get(this.employeeCard).should('have.length.greaterThan', 0)
    }
    selectEmployee(index) {
        cy.get(this.employeeCard).eq(index).click()
    }
    //button search
    submitSearch() {
        cy.get(this.searchButton).click()
    }
    
    submitSearchAndWait() {
        cy.intercept('GET', '**/api/v2/directory/employees*').as('getEmployees')
        cy.get(this.searchButton).click()
        cy.wait('@getEmployees')
    }

    //Search by name
    searchEmployeeName(name) {
        // cy.get(this.inputName).type(name)
        cy.contains(this.inputGroup, 'Employee Name').find('input').type(name)
    }
    selectEmployeeName(name) {
        cy.get(this.selectNameSuggestion).should('be.visible')
        cy.get(this.selectNameSuggestion).contains(name).click()
    }
    searchResultName(name) {
        cy.get('.oxd-loading-spinner').should('not.exist')
        cy.get(this.employeeName).should(($cards) => {
            expect($cards.length).to.be.greaterThan(0)
            $cards.each((_, el) => {
            expect(el.innerText).to.include(name)
            })
        })
    }
    //Search by job title
    searchEmployeeJobTitle(jobTitle) {
        cy.contains(this.inputGroup, 'Job Title').find(this.selectDropdownInput).click()
        cy.get(this.selectJobTitle).contains(jobTitle).click()
    }

    searchResultJobTitle(jobTitle) {
        cy.get('@getEmployees').its('response.body.data.length').then((total) => {
        cy.get(this.employeeCard).should('have.length', total)
        })
        cy.get(this.employeeJobTitle).each(($el) => {
            expect($el.text().trim()).to.include(jobTitle)
        })
    }   

    //Search by location
    searchEmployeeLocation(location) {
        cy.contains(this.inputGroup, 'Location').find(this.selectDropdownInput).click()
        cy.get(this.selectLocation).contains(location).click()
    }

    searchResultLocation(location) {
        cy.get('.oxd-loading-spinner').should('not.exist')
        cy.get(this.employeeLocation).should(($locations) => {
            expect($locations.length).to.be.greaterThan(0)
            $locations.each((_, el) => {
                expect(el.textContent.trim()).to.include(location)
            })
        })
    }

    searchResultCombination(name, jobTitle, location) {
        cy.get('.oxd-loading-spinner').should('not.exist')
        cy.get(this.employeeCard).should(($cards) => {
            expect($cards.length).to.be.greaterThan(0)
            $cards.each((_, el) => {
                const cardName = el.querySelector(this.employeeName)?.textContent.trim()
                const cardJobTitle = el.querySelector(this.employeeJobTitle)?.textContent.trim()
                const cardLocation = el.querySelector(this.employeeLocation)?.textContent.trim()

                expect(cardName).to.include(name)
                expect(cardJobTitle).to.include(jobTitle)
                expect(cardLocation).to.include(location)
            })
        })
    }

    toastMessageAlert(text) {
        cy.get(this.toastMessage).should('be.visible').and('contain.text', text)
    }

}
export default DirectoryPage
