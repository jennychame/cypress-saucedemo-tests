
export class InventoryPage {

  addTwoProducts(): Cypress.Chainable<string[]> {

    const selectedProducts: string[] = [];

    cy.get('.inventory_item_description')
      .should('have.length.greaterThan', 1);

    [0, 1].forEach((index) => {

      cy.get('.inventory_item_description')
        .eq(index)
        .within(() => {

          cy.get('[data-test="inventory-item-name"]')
            .invoke('text')
            .then((name) => {
              selectedProducts.push(name.trim());
            });

          cy.get('.btn_inventory').click();

        });

    });

    return cy.then(() => selectedProducts);
  }

  cartBadge() {
    return cy.get('.shopping_cart_badge');
  }

  openCart() {
    cy.get('[data-test="shopping-cart-link"]').click();
  }

}