class ProfilePage {
    elements = {
        headerText: '#nameofuser',
        logoutNavlink: '#logout2'
    }
    constants = {
        profileUsername: 'Welcome Արթուր',
    }
    assertProfileUsername() {
        cy.get(this.elements.headerText).should('exist').and('contain', this.constants.profileUsername)
    }
    assertNavlinkPresence(locator) {
        cy.get(locator).should('exist').and('be.visible')
    }
    checkNavlinkInvisibility(locator) {
        cy.get(locator).should('exist').and('not.be.visible')
    }
}
export default ProfilePage