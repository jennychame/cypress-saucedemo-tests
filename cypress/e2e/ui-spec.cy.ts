describe('Login Tests', () => {
  it('should complete checkout with two distinct products', () => {
    cy.visit('https://www.saucedemo.com/');

    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
    cy.url().should('include', '/inventory.html');

    const selectedProducts: string[] = [];

    [0,1].forEach((index) => {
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
    })


    cy.then(() => {
    expect(selectedProducts).to.have.length(2);
    expect(new Set(selectedProducts).size).to.eq(2);
    });

    cy.get('.shopping_cart_badge').should('have.text', '2');
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.url().should('include', '/cart.html');

    cy.then(() => {
      selectedProducts.forEach((productName) => {
        cy.contains('[data-test="inventory-item-name"]', productName).should('be.visible');
      })
    })

    cy.get('[data-test="item-quantity"]')
    .should('have.length', 2)
    .each(($quantity) => {
      cy.wrap($quantity).should('have.text', '1');
    });

    cy.get('[data-test="checkout"]').click();
    cy.url().should('include', '/checkout-step-one.html');

    cy.get('[data-test="firstName"]').type('Jennifer');
    cy.get('[data-test="lastName"]').type('Chavez');
    cy.get('[data-test="postalCode"]').type('12345');
    cy.get('[data-test="continue"]').click();
    cy.url().should('include', '/checkout-step-two.html');

    cy.get('[data-test="finish"]').click();
    cy.get('[data-test="complete-header"]').should('have.text', 'Thank you for your order!');
    cy.url().should('include', '/checkout-complete.html');

  })
})