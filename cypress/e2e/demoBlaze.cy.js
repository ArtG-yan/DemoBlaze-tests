import LoginPage from "../pageObject/loginPage"
import ProfilePage from "../pageObject/profilePage"
import ProductPage from "../pageObject/productPage"
describe('Test login and add to cart functionalities', () => {
  const loginPage = new LoginPage()
  const profilePage = new ProfilePage()
  const productPage = new ProductPage()
  beforeEach(() => {
    loginPage.openPage(loginPage.constants.url)
  })
  it('Test login with valid credentials', () => {
    loginPage.clickNavlink(loginPage.elements.loginNavlink)
    cy.wait(1000)
    loginPage.assertTitlePresence(loginPage.elements.loginTitle)
    loginPage.typeText(loginPage.elements.usernameField, loginPage.constants.username)
    loginPage.typeText(loginPage.elements.passwordField, loginPage.constants.password)
    loginPage.clickButton()
    profilePage.assertProfileUsername()
    profilePage.assertNavlinkPresence(profilePage.elements.logoutNavlink)
    profilePage.checkNavlinkInvisibility(loginPage.elements.loginNavlink)
  })
  it('Test add product to cart', () => {
    productPage.clickLink(productPage.elements.samsungS6Link)
    productPage.clickButton(productPage.elements.addToCartButton)
    productPage.checkAlert(productPage.constants.alertText)
    cy.wait(1000)
    productPage.clickLink(productPage.elements.cartNavlink)
    productPage.checkProductInCart(productPage.elements.samsungS6InCart)
    productPage.checkProductName(productPage.constants.samsungTitle)
  })
})