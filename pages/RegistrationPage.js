import { BasePage } from './BasePage.js'

export class RegistrationPage extends BasePage {
  constructor(page) {
    super(page)
    this.genderMaleRadio = 'input#gender-male'
    this.genderFemaleRadio = 'input#gender-female'
    this.firstNameInput = 'input#FirstName'
    this.lastNameInput = 'input#LastName'
    this.emailInput = 'input#Email'
    this.passwordInput = 'input#Password'
    this.confirmPasswordInput = 'input#ConfirmPassword'
    this.companyInput = 'input#Company'
    this.newsletterCheckbox = 'input#Newsletter'
    this.specialOffersCheckbox = 'input#RememberMe'
    this.registerButton = 'button#register-button'
    this.successMessage = 'div.page-body'
    this.errorMessages = 'span.field-validation-error'
    this.titleDropdown = 'select#Title'
    this.dayOfBirthDropdown = 'select[name="DateOfBirthDay"]'
    this.monthOfBirthDropdown = 'select[name="DateOfBirthMonth"]'
    this.yearOfBirthDropdown = 'select[name="DateOfBirthYear"]'
  }

  async fillRegistrationForm(userData) {
    // Select gender
    if (userData.gender === 'female') {
      await this.page.locator(this.genderFemaleRadio).check()
    } else {
      await this.page.locator(this.genderMaleRadio).check()
    }

    // Fill basic information
    await this.fill(this.firstNameInput, userData.firstName)
    await this.fill(this.lastNameInput, userData.lastName)

    // Fill optional fields
    if (userData.company) {
      const companyInput = this.page.locator(this.companyInput)
      if (await companyInput.isVisible()) {
        await this.fill(this.companyInput, userData.company)
      }
    }

    // Fill email
    await this.fill(this.emailInput, userData.email)

    // Fill password
    await this.fill(this.passwordInput, userData.password)
    await this.fill(this.confirmPasswordInput, userData.confirmPassword)

    // Select date of birth if provided
    if (userData.dateOfBirth) {
      await this.selectDropdownOption(this.dayOfBirthDropdown, userData.dateOfBirth.day)
      await this.selectDropdownOption(this.monthOfBirthDropdown, userData.dateOfBirth.month)
      await this.selectDropdownOption(this.yearOfBirthDropdown, userData.dateOfBirth.year)
    }
  }

  async selectDropdownOption(selector, value) {
    const dropdown = this.page.locator(selector)
    if (await dropdown.isVisible()) {
      await dropdown.selectOption(value)
    }
  }

  async checkNewsletterCheckbox() {
    const checkbox = this.page.locator(this.newsletterCheckbox)
    if (await checkbox.isVisible()) {
      await checkbox.check()
    }
  }

  async checkSpecialOffersCheckbox() {
    const checkbox = this.page.locator(this.specialOffersCheckbox)
    if (await checkbox.isVisible()) {
      await checkbox.check()
    }
  }

  async clickRegisterButton() {
    await this.click(this.registerButton)
    await this.waitForLoadState()
  }

  async getSuccessMessage() {
    return await this.getText(this.successMessage)
  }

  async getErrorMessages() {
    return await this.getText(this.errorMessages)
  }

  async isErrorMessageVisible() {
    return await this.isVisible(this.errorMessages)
  }

  async register(userData) {
    await this.fillRegistrationForm(userData)
    await this.checkNewsletterCheckbox()
    await this.checkSpecialOffersCheckbox()
    await this.clickRegisterButton()
  }
}

export default RegistrationPage
