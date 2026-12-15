
import { LoginPage } from '../page-object/LoginPage';
import { InventoryPage } from '../page-object/InventoryPage';
import { CartPage } from '../page-object/CartPage';
import { CheckoutPage } from '../page-object/CheckoutPage';

describe('E-commerce Checkout Tests', () => {
  it('should complete checkout with two distinct products', () => {
    const loginPage = new LoginPage();
    const inventoryPage = new InventoryPage();
    const cartPage = new CartPage();
    const checkoutPage = new CheckoutPage();

    cy.fixture('users').then((users) => {
      cy.env(['SAUCE_PASSWORD']).then((env) => {
        loginPage.visit();

        loginPage.login(
          users.standardUser.username,
          env.SAUCE_PASSWORD
        );

        cy.url().should('include', '/inventory.html');

        inventoryPage.addTwoProducts().then((selectedProducts) => {
          expect(selectedProducts).to.have.length(2);
          expect(new Set(selectedProducts).size).to.eq(2);

          inventoryPage.cartBadge().should('have.text', '2');

          inventoryPage.openCart();
          cy.url().should('include', '/cart.html');

          cartPage.productNames().should('have.length', 2);

          selectedProducts.forEach((productName) => {
            cartPage.findProduct(productName)
              .should('be.visible')
              .and('have.text', productName);
          });

          cartPage.quantities()
            .should('have.length', 2)
            .each(($quantity) => {
              cy.wrap($quantity).should('have.text', '1');
            });

          cartPage.checkout();
          cy.url().should('include', '/checkout-step-one.html');

          checkoutPage.fillCustomerInformation(
            users.checkout.firstName,
            users.checkout.lastName,
            users.checkout.postalCode
          );

          checkoutPage.continueCheckout();
          cy.url().should('include', '/checkout-step-two.html');

          selectedProducts.forEach((productName) => {
            cartPage.findProduct(productName)
              .should('be.visible')
              .and('have.text', productName);
          });

          checkoutPage.finishPurchase();
          cy.url().should('include', '/checkout-complete.html');

          checkoutPage.confirmationMessage()
            .should('have.text', 'Thank you for your order!');
        });
      });
    });
  });
});
