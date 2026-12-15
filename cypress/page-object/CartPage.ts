
export class CartPage {

  productNames() {
    return cy.get('[data-test="inventory-item-name"]');
  }

  findProduct(name: string) {
    return cy.contains(
      '[data-test="inventory-item-name"]',
      name
    );
  }

  quantities() {
    return cy.get('[data-test="item-quantity"]');
  }

  checkout() {
    cy.get('[data-test="checkout"]').click();
  }

}