/**
 * Web Elements Constants
 * Maps all selectors for testautomationpractice.blogspot.com
 * Discovered via automated web element scanner
 * Used for data-driven testing and element management
 */

export const SELECTORS = {
  // ==== FORM INPUTS ====
  nameInput: '#name',
  emailInput: '#email',
  phoneInput: '#phone',
  nameInputByPlaceholder: 'input[placeholder="Enter Name"]',
  emailInputByPlaceholder: 'input[placeholder="Enter EMail"]',
  phoneInputByPlaceholder: 'input[placeholder="Enter Phone"]',

  // ==== RADIO BUTTONS ====
  maleRadio: '#male',
  femaleRadio: '#female',
  genderRadioByName: 'input[name="gender"]',

  // ==== CHECKBOXES ====
  sundayCheckbox: '#sunday',
  mondayCheckbox: '#monday',
  tuesdayCheckbox: '#tuesday',
  wednesdayCheckbox: '#wednesday',
  thursdayCheckbox: '#thursday',
  fridayCheckbox: '#friday',
  saturdayCheckbox: '#saturday',
  daysCheckboxes: 'input[type="checkbox"][id]',

  // ==== DATE INPUTS ====
  datepicker: '#datepicker',
  txtDate: '#txtDate',
  startDate: '#start-date',
  endDate: '#end-date',

  // ==== FILE UPLOAD INPUTS ====
  singleFileInput: '#singleFileInput',
  multipleFilesInput: '#multipleFilesInput',

  // ==== DROPDOWNS ====
  countrySelect: '#country',
  colorsSelect: '#colors',
  animalsSelect: '#animals',

  // ==== TEXT AREAS ====
  textarea: '#textarea',

  // ==== BUTTONS ====
  submitBtn: 'button:has-text("Submit")',
  uploadSingleFileBtn: 'button:has-text("Upload Single File")',
  uploadMultipleFilesBtn: 'button:has-text("Upload Multiple Files")',
  startBtn: 'button[name="start"]',
  alertBtn: '#alertBtn',
  confirmBtn: '#confirmBtn',
  promptBtn: '#promptBtn',
  newTabBtn: 'button:has-text("New Tab")',
  popupWindowsBtn: '#PopUp',
  pointMeBtn: 'button:has-text("Point Me")',
  copyTextBtn: 'button:has-text("Copy Text")',
  btn1: '#btn1',
  btn2: '#btn2',
  btn3: '#btn3',

  // ==== SPECIAL INPUTS ====
  wikipediaSearchInput: '#Wikipedia1_wikipedia-search-input',
  field1: '#field1',
  field2: '#field2',
  amount: '#amount',
  comboBox: '#comboBox',
  input1: '#input1',
  input2: '#input2',
  input3: '#input3',

  // ==== TABLES ====
  taskTable: '#taskTable',
  productTable: '#productTable',
  tableBody: 'table tbody tr',
  tableHeader: 'table thead th',

  // ==== LINKS ====
  links: 'a',
  homeLink: 'a:has-text("Home")',
  udemyCoursesLink: 'a[href*="udemy"]',
  onlineTrainingLink: 'a[href*="pavanonlinetrainings"]',
  blogLink: 'a[href*="pavantestingtools"]',
  playwrightLink: 'a:has-text("PlaywrightPractice")',
  guiElementsLink: 'a:has-text("GUI Elements")',

  // ==== HEADINGS ====
  pageTitle: 'h1',
  pageHeadings: 'h2, h3, h4',
  guiElementsHeading: 'h3:has-text("GUI Elements")',

  // ==== SECTION HEADINGS ====
  uploadFilesSection: 'h2:has-text("Upload Files")',
  staticWebTableSection: 'h2:has-text("Static Web Table")',
  dynamicWebTableSection: 'h2:has-text("Dynamic Web Table")',
  paginationWebTableSection: 'h2:has-text("Pagination Web Table")',
  tabsSection: 'h2:has-text("Tabs")',
  dynamicButtonSection: 'h2:has-text("Dynamic Button")',
  alertsPopupsSection: 'h2:has-text("Alerts & Popups")',
  mouseHoverSection: 'h2:has-text("Mouse Hover")',
  doubleClickSection: 'h2:has-text("Double Click")',
  dragDropSection: 'h2:has-text("Drag and Drop")',
  sliderSection: 'h2:has-text("Slider")',
  svgElementsSection: 'h2:has-text("SVG Elements")',
  scrollingDropdownSection: 'h2:has-text("Scrolling DropDown")',
  labelsLinksSection: 'h2:has-text("Labels And Links")',
  formSection: 'h2:has-text("Form")',
  footerLinksSection: 'h2:has-text("Footer Links")',
  shadowDOMSection: 'h2:has-text("ShadowDOM")',
};

export const TEST_URLS = {
  baseURL: 'https://testautomationpractice.blogspot.com/',
};

export const TEST_DATA_SETS = {
  validUser: {
    name: 'Rishabh Jain',
    email: 'rishabh@gmail.com',
    phone: '9999999999',
    gender: 'male',
  },
  invalidEmail: {
    name: 'John Doe',
    email: 'invalid-email',
    phone: '1234567890',
    gender: 'female',
  },
  specialCharacters: {
    name: 'Test@#$%',
    email: 'test@test.com',
    phone: '9876543210',
    gender: 'male',
  },
};

