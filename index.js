// 🧱 Step 1 — Create your root container.
// In your JS file:
// • Grab the one element that already exists in index.html (probably #app).
// • Everything else will be created inside this.
// This keeps you aligned with the rule: index.html is not modified.
// ---
// 🧩 Step 2 — Build the high‑level structure (empty shells)
// Create functions that return DOM elements:
// • renderHeader()
// • renderForm()
// • renderControls()
// • renderBankSection()
// • renderOddsSection()
// • renderEvensSection()
// Inside each function, just create the elements and set text.
// No event listeners yet.
// No state yet.
// No sorting yet.
// Your goal is to see the full UI on the page.
// ---
// 📝 Step 3 — Build the header component
// Super simple:
// • A <h1> with “Odds and Events”.
// Return it.
// ---
// 🧮 Step 4 — Build the form component
// This includes:
// • A <label>: “Add a number to the bank”
// • An <input type="number">
// • A button: “Add number”
// For now, the button does nothing.
// Just create it and return the whole form container.
// ---
// 🎛️ Step 5 — Build the controls component
// This includes:
// • Button: “Sort 1”
// • Button: “Sort All”
// Again, no logic yet.
// Just create and return.
// ---
// 📦 Step 6 — Build the display sections
// Each section should have:
// • A title (<h2>): “Bank”, “Odds”, “Evens”
// • A container for numbers (empty for now)
// You can use:
// • <div>
// • <ul>
// • <p>
// • Whatever layout you prefer
// Just return the structure.
// ---
// 🔄 Step 7 — Build your `render()` function
// This is the heart of the app.
// For now, it only:
// 1. Clears the root container.
// 2. Appends:
// 	◦ Header
// 	◦ Form
// 	◦ Controls
// 	◦ Bank section
// 	◦ Odds section
// 	◦ Evens section
// Still no state.
// Still no event listeners.
// Still no sorting.
// Your only goal is to see the UI appear correctly.
// ---
// 🧪 Step 8 — Test the UI visually
// Open the page and confirm:
// • All sections show up.
// • Buttons are visible.
// • Input is visible.
// • Layout looks reasonable.
// If something looks off, fix the structure now before adding logic.
// ---
// 🎯 Why this order works
// Because once the UI skeleton is done:
// • Adding event listeners becomes easy.
// • Adding state becomes easy.
// • Adding sorting logic becomes easy.
// • Rerendering becomes easy.
// You’re building the house frame before installing plumbing.

const container = document.getElementById("app"); //container
console.log(container);

function renderHeader() {
  const h1 = document.createElement("h1"); //h1
  h1.textContent = "Odds and Events";

  return h1;
}

function renderForm() {
  const formContainer = document.createElement("div");

  const myInputLabel = document.createElement("label");
  myInputLabel.setAttribute("for", "myInput");
  myInputLabel.textContent = "Add a number to the bank";

  const myInput = document.createElement("input");
  myInput.type = "text";
  myInput.id = "myInput";
  myInput.inputMode = "numeric";
  myInput.pattern = "[0-9]*";

  const addButton = document.createElement("button");
  addButton.textContent = "Add number";
  addButton.classList.add("add-btn");
  // no event listener yet

  formContainer.appendChild(myInputLabel);
  formContainer.appendChild(myInput);
  formContainer.appendChild(addButton);

  return formContainer;
}
function renderSort() {
  const sortBlock = document.createElement("div");

  const sort1 = document.createElement("button");
  sort1.textContent = "Sort 1";
  sort1.classList.add("sort1-btn");
  const sortAll = document.createElement("button");
  sortAll.textContent = "Sort All";
  sortAll.classList.add("sortall-btn");

  //   sortBlock.append(sortBlock);
  sortBlock.appendChild(sort1);
  sortBlock.appendChild(sortAll);

  //   sortBlock.appendChild(sortAll);

  return sortBlock;
}

//  • renderBankSection()

function renderBank() {
  const bankBlock = document.createElement("div");
  const bankHeading = document.createElement("h2");
  const bank = document.createElement("div");
  bank.classList.add("bank-list");

  bankHeading.textContent = "Bank";

  bankBlock.appendChild(bankHeading);
  bankBlock.appendChild(bank);
  return bankBlock;
}
// • renderOddsSection()

function renderOdd() {
  const oddBlock = document.createElement("div");
  const oddHeading = document.createElement("h2");
  const odd = document.createElement("div");
  odd.classList.add("odd-list");

  oddHeading.textContent = "Odd";

  oddBlock.appendChild(oddHeading);
  oddBlock.appendChild(odd);
  return oddBlock;
}
// • renderEvensSection()
function renderEven() {
  const evenBlock = document.createElement("div");
  const evenHeading = document.createElement("h2");
  const even = document.createElement("div");
  even.classList.add("even-list");

  evenHeading.textContent = "Even";

  evenBlock.appendChild(evenHeading);
  evenBlock.appendChild(even);
  return evenBlock;
}

function render() {
  container.innerHTML = "";

  container.appendChild(renderHeader());
  container.appendChild(renderForm());
  container.appendChild(renderSort());
  container.appendChild(renderBank());
  container.appendChild(renderOdd());
  container.appendChild(renderEven());

  const bankList = container.querySelector(".bank-list");
  const oddList = container.querySelector(".odd-list");
  const evenList = container.querySelector(".even-list");

  bankList.textContent = bank.join(", ");
  oddList.textContent = odds.join(", ");
  evenList.textContent = evens.join(", ");
}
//   const bankList = container.querySelector(".bank-list");
//   const oddList = container.querySelector(".odd-list");
//   const evenList = container.querySelector(".even-list");

// render();
function handleAdd() {
  // 1. Get the input value
  const input = document.querySelector("#myInput");
  const value = input.value;

  // 2. Convert to number
  const num = Number(value);

  // 3. Push into bank if valid
  if (!Number.isNaN(num)) {
    bank.push(num);
  }

  // 4. Clear input
  input.value = "";

  // 5. Re-render UI (later you’ll also show bank contents)
  render();
  attachEventListeners();
}

function handleSort1() {
  // If bank is empty, do nothing
  if (bank.length === 0) {
    return;
  }

  // Remove the first number
  const num = bank.shift();

  // Sort into odd or even
  if (num % 2 === 0) {
    evens.push(num);
  } else {
    odds.push(num);
  }

  // Re-render UI
  render();
  attachEventListeners();
}

function handleSortAll() {
  // Loop through everything in the bank
  for (const num of bank) {
    if (num % 2 === 0) {
      evens.push(num);
    } else {
      odds.push(num);
    }
  }

  // Clear the bank
  bank = [];

  // Re-render UI
  render();
  attachEventListeners();
}

function attachEventListeners() {
  const addButton = document.querySelector(".add-btn");
  const sort1 = document.querySelector(".sort1-btn");
  const sortAll = document.querySelector(".sortall-btn");

  addButton.addEventListener("click", handleAdd);

  sort1.addEventListener("click", handleSort1);
  sortAll.addEventListener("click", handleSortAll);
}

// state = your data stored in variables

// • bank holds numbers waiting to be sorted
let bank = [];

// • odds holds odd numbers
let odds = [];

// • evens holds even numbers]
let evens = [];

render();
attachEventListeners();
