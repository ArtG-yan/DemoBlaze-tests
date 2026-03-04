class LoginPage {
    elements = {
        loginNavlink: '#login2',
        loginTitle: '#logInModalLabel',
        usernameField: '#loginusername',
        passwordField: '#loginpassword',
        loginButton: "button[onclick='logIn()']",
    }
    constants = {
        url: 'https://demoblaze.com/',
        username:'Արթուր',
        password: 'արթուր123',
    }
    openPage(url){
        cy.visit(url)
    }
    clickNavlink(locator) {
        cy.get(locator).click()
    }
    assertTitlePresence(locator) {
        cy.get(locator).should('exist').and('be.visible')
    }
    typeText(locator, text) {
        cy.get(locator).type(text)
    }
    clickButton() {
        cy.get(this.elements.loginButton).click()
    }
}
export default LoginPage