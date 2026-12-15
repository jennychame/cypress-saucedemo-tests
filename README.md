# Bug Report: Add to Cart and Remove Buttons Do Not Work for Some Products

**Application:** SauceDemo (Swag Labs)  
**URL:** https://www.saucedemo.com/  
**Severity:** High

## Description

When logged in as `problem_user`, the **Add to Cart** buttons do not work for certain products on the inventory page, even after repeated clicks. Some products can be added successfully, but clicking their **Remove** buttons does not remove them from the cart.

## Preconditions

- Log in to SauceDemo using the `problem_user` account.

## Steps to Reproduce

1. Log in to SauceDemo as `problem_user`.
2. On the inventory page, click the **Add to Cart** button for each product, one at a time.
3. For products that were not added to the cart, try clicking **Add to Cart** again, including double-clicking the button.
4. For products that were added successfully, click their **Remove** buttons.
5. Check whether the products are added to or removed from the cart as expected.

## Expected Result

Clicking **Add to Cart** should add the selected product to the cart. Clicking **Remove** should remove that product from the cart.

## Actual Result

Some products cannot be added to the cart, even after repeated clicks. Other products can be added, but clicking **Remove** does not remove them from the cart.
