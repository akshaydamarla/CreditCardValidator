# 💳 Credit Card Validator

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

A lightweight web application that validates credit card numbers using the **Luhn Algorithm (Mod 10)**. The application performs checksum validation directly in the browser without requiring a backend server or external libraries.

## 🚀 Features

- Credit card number validation using the Luhn Algorithm
- Instant validation results on button click
- Color-coded feedback for valid and invalid checksums
- Client-side processing
- Zero external JavaScript dependencies
- No backend or database required

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Application structure and input elements |
| CSS3 | User interface and styling |
| JavaScript | Validation logic and DOM manipulation |
| Luhn Algorithm | Checksum verification |

## 🧠 How It Works

The Luhn Algorithm is a checksum formula used to detect common errors in identification numbers, including credit card numbers.

### Algorithm

1. Extract the digits from the entered card number.
2. Starting from the second digit from the right, double every alternate digit.
3. If a doubled digit exceeds 9, add its individual digits.
4. Calculate the sum of all resulting digits.
5. Check whether the total is divisible by 10.

```javascript
if (total % 10 === 0) {
    console.log("Valid Card");
} else {
    console.log("Invalid Card");
}
```

### Example

Consider the following test card number.

```text
4111 1111 1111 1111
```

| Step | Result |
|------|--------|
| Original digits | 4 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 |
| After doubling alternate digits | 8 1 2 1 2 1 2 1 2 1 2 1 2 1 2 1 |
| Total sum | 30 |
| Modulo operation | 30 % 10 = 0 |
| Result | ✅ Valid checksum |

## 📁 Project Structure

```text
CreditCardValidator/
├── index.html    # Application structure
├── style.css     # Styles and layout
├── index.js      # Luhn Algorithm and validation logic
└── README.md     # Project documentation
```

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/akshaydamarla/CreditCardValidator.git
```

### 2. Navigate to the project directory

```bash
cd CreditCardValidator
```

### 3. Run the application

Open `index.html` in your preferred web browser.

Alternatively, use the Live Server extension in Visual Studio Code.

## 🧪 Test Cases

Use the following dummy card numbers for testing.

| Card Number | Expected Result |
|-------------|-----------------|
| 4111111111111111 | ✅ Valid |
| 5555555555554444 | ✅ Valid |
| 4012888888881881 | ✅ Valid |
| 4111111111111112 | ❌ Invalid |
| 1234567890123456 | ❌ Invalid |

Enter the numbers without spaces or hyphens.

## ⏱️ Algorithm Complexity

For a card number containing `n` digits, a general implementation of the current array-based approach has the following complexity.

| Complexity | Value |
|------------|-------|
| Time Complexity | O(n) |
| Space Complexity | O(n) |

The current implementation processes a fixed array of 16 digits.

## 🔒 Privacy & Limitations

- Validation runs locally in the browser.
- No card numbers are transmitted to a backend server.
- The current implementation is designed around 16-digit inputs.
- A valid checksum does not confirm that a card exists, is active, or can process payments.
- Use dummy card numbers for testing only.

## 📈 Future Enhancements

- [ ] Automatic card issuer detection
- [ ] Dynamic card number formatting
- [ ] Support for variable-length card numbers
- [ ] Strict input validation
- [ ] Real-time validation while typing
- [ ] Dark and light mode
- [ ] Automated unit tests

## 📚 Concepts Demonstrated

- JavaScript DOM manipulation
- Event handling
- Array operations
- Mathematical algorithms
- Checksum validation
- Conditional statements and loops
- Client-side form processing

## 👨‍💻 Author

**Akshay Damarla**

- GitHub: [@akshaydamarla](https://github.com/akshaydamarla)

---

⭐ If you find this project useful, consider giving it a star.
