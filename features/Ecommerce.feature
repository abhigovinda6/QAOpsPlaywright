Feature: Ecommerce Validations

  @Regression
  Scenario: Placing Order
    Given login to ecommerce application with "sam.smith54@example.com" and "Password123!"
    When search for product "ZARA COAT 3" and add to cart
   Then the product should be visible or displayed in the cart
   When enter the details and place the order
   Then verify order in the order history
   

   Scenario Outline: Placing Order with different products
     Given login to ecommerce application with "sam.smith54@example.com" and "Password123!"
     When search for product "<product>" and add to cart
     Then the product should be visible or displayed in the cart
     When enter the details and place the order
     Then verify order in the order history
     
     Examples:
       | product |
       | ZARA COAT 3 |
       | ADIDAS ORIGINAL |
       | iphone 13 pro |