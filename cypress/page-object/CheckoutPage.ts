
export class CheckoutPage {

  fillCustomerInformation(
    firstName: string,
    lastName: string,
    postalCode: string
  ) {
    cy.get('[data-test="firstName"]').type(firstName);
    cy.get('[data-test="lastName"]').type(lastName);
    cy.get('[data-test="postalCode"]').type(postalCode);
  }

  continueCheckout() {
    cy.get('[data-test="continue"]').click();
  }

  finishPurchase() {
    cy.get('[data-test="finish"]').click();
  }

  confirmationMessage() {
    return cy.get('[data-test="complete-header"]');
  }

}
