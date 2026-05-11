# playwright-automation-with-js
# playwright-automation-with-js
# Playwright Automation Framework – SauceDemo

## Overview

This project is an end-to-end UI automation framework built using Playwright with JavaScript for testing the SauceDemo application.

The framework is designed with scalability, maintainability, and CI/CD integration in mind by following modern automation testing best practices.

Application Under Test:
[https://www.saucedemo.com/](https://www.saucedemo.com/)

---

# Tech Stack

* Playwright
* JavaScript (Node.js)
* GitHub Actions
* HTML Reporting

---

# Features

* Cross-browser test execution
* End-to-end UI automation
* Parallel test execution
* CI/CD integration using GitHub Actions
* Screenshot and trace generation on failure
* HTML test reporting
* Environment-based configuration
* Scalable framework structure

---

# Project Structure

```bash
project-root/
│
├── tests/
│   └── end-toend-flow.spec.js
│
├── pages/
│   ├── LoginPage.js
│   ├── InventoryPage.js
|   ├── cartPage.js
│   └── CheckoutPage.js
│
├── test-data/
│   ├── loginData.json
│   └── CheckoutData.json
|
│
├── .env
├── .gitignore
├── playwright.config.js
├── playwright.yml
├── package.json
└── README.md
```

---

# Installation

## Clone the Repository

```bash
git clone https://github.com/your-username/playwright-automation-with-js.git
cd playwright-js-framework
```

## Install Dependencies

```bash
npm install
```

## Install Playwright Browsers

```bash
npx playwright install
```

---

# Environment Configuration

The framework uses a `.env` file for environment-based configuration.

Example:

```env
URL=https://www.saucedemo.com/
```

---

# Running Tests

## Run All Tests

```bash
npx playwright test
```

## Run Tests in Headed Mode

```bash
npx playwright test --headed
```

## Run Specific Test File

```bash
npx playwright test tests/login.spec.js
```

## Run Tests on Chromium Browser

```bash
npx playwright test --project=chromium
```

---

# Reporting

After test execution, open the HTML report using:

```bash
npx playwright show-report
```

The report contains:

* Test execution summary
* Passed and failed test cases
* Screenshots
* Trace files
* Error logs

---

# CI/CD Integration

This project includes GitHub Actions workflow configuration using `playwright.yml`.

The pipeline automatically:

* Installs dependencies
* Installs Playwright browsers
* Executes Playwright test suites
* Uploads HTML reports as workflow artifacts

Workflow triggers:

* Push to `main` or `master`
* Pull requests to `main` or `master`

---

# Test Scenarios Covered

## Login Module

* Valid login

## Product Module

* Add products to cart
* Remove products from cart

## Checkout Module

* Complete checkout process
* Order confirmation validation

---

# Best Practices Implemented

* Page Object Model (POM)
* Reusable methods and locators
* Environment-based configuration
* Clean and scalable folder structure
* Parallel execution support
* CI/CD-ready framework


---

# Author

Sumaiya Haq Aftabi Momo
SQA Engineer | ISTQB Certified Tester
