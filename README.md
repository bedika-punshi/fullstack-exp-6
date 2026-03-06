
# fullstack-exp-6
React Experiments – Form Handling and Validation

Experiment 6.1: Handling Forms Using Controlled Components
Aim
To create and handle forms in a frontend application using controlled components in React.

Software Requirements
* Node.js
* React
* VS Code
* Web Browser

Theory
Controlled components are React components in which form data is handled by the component’s state. React state becomes the single source of truth for form inputs. The value of the input field is controlled using `useState`, and any changes are handled using event handlers such as `onChange`.

Procedure
1. Create a React application.
2. Create a form component.
3. Use `useState` to store input values.
4. Handle input change events.
5. Submit the form using an event handler.

Implementation
The form collects user details such as **Name and Email**. The input fields are connected to React state using `useState`. When the form is submitted, the values entered by the user are displayed.

Result
A React form was successfully created using controlled components. The input values were managed using React state and handled through event handlers.
<img width="1512" height="982" alt="Screenshot 2026-03-06 at 12 24 18 PM" src="https://github.com/user-attachments/assets/49a542d8-76a5-46c1-874d-bcb57edd4d51" />
<img width="1512" height="982" alt="Screenshot 2026-03-06 at 12 37 24 PM" src="https://github.com/user-attachments/assets/76078ff4-85a9-415a-9a41-4f53ae6e3de5" />
<img width="1512" height="982" alt="Screenshot 2026-03-06 at 12 24 41 PM" src="https://github.com/user-attachments/assets/098b7541-0d09-436d-896e-56227005f909" />




Experiment 2: Client-Side Form Validation

Aim
To validate form inputs on the client side before submission.

Theory
Client-side validation ensures that the user enters correct data before sending it to the server. It provides immediate feedback and improves user experience by preventing incorrect data submission.

Procedure
1. Create a form with input fields.
2. Define validation conditions.
3. Display error messages for invalid inputs.
4. Allow submission only when all inputs are valid.

Validation Conditions
Email Validation
The email must:
* Contain `@`
* Contain a valid domain such as `.com`, `.in`, or other country code.

Password Validation
The password must:
1. Start with a **capital letter**
2. Contain **at least one number**
3. Contain **at least one special character**
4. Have **minimum 5 characters**

Implementation
A login form was created with two fields:
* Email
* Password

Regular expressions (Regex) were used to validate both inputs. If the inputs do not meet the required conditions, an error message is displayed. The form is submitted only when all conditions are satisfied.

Result
Client-side validation was successfully implemented in React. The form displays error messages for invalid inputs and allows submission only when the entered data meets all validation conditions.
<img width="1512" height="982" alt="Screenshot 2026-03-06 at 12 25 14 PM" src="https://github.com/user-attachments/assets/dfe2768c-56bd-43d9-a289-9254bac2da98" />
<img width="1512" height="982" alt="Screenshot 2026-03-06 at 12 35 21 PM" src="https://github.com/user-attachments/assets/096b8423-ce32-4119-8aa9-dcd1e5630696" />
<img width="1512" height="982" alt="Screenshot 2026-03-06 at 12 25 29 PM" src="https://github.com/user-attachments/assets/dea21c8d-5f34-4375-be59-dae08264835f" />
<img width="1512" height="982" alt="Screenshot 2026-03-06 at 12 26 10 PM" src="https://github.com/user-attachments/assets/636af9d3-757e-4baf-aa30-67a93826e280" />

