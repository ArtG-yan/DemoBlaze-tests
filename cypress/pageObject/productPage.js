class ProductPage {
    elements = {
        samsungS6Link: '[href="prod.html?idp_=1"].hrefch',
        addToCartButton: 'Add to cart',
        cartNavlink: '#cartur',
        samsungS6InCart: '.success'
    }
    constants = {
        alertText: 'Product added',
        samsungTitle: 'Samsung galaxy s6'
    }
    clickLink(locator) {
        cy.get(locator).click()
    }
    clickButton(locator) {
        cy.contains(locator).click()
    }
    checkAlert(expectedText) {
        cy.on('window:alert', (alertText) => {
          expect(alertText).to.eq(expectedText);
        })
    }
    checkProductInCart(locator){
        cy.get(locator).should('exist').and('be.visible')
    }
    checkProductName(locator){
        cy.contains(locator).should('exist').and('be.visible')
    }
}
export default ProductPage