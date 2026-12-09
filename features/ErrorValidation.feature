Feature: Ecommerce Error Validations

  @Validation
  Scenario: Invalid credentials error
    Given login to application with "sam.smith54@example.com" and "Password123!"
   Then verify error message is displayed
   


   Scenario Outline: Invalid credentials error with different credentials
     Given login to application with "<username>" and "<password>"
     Then verify error message is displayed
     
     Examples:
       | username | password |
       | sam.smith54@example.com | Password123! |
       | wrong@example.com | wrongpassword |