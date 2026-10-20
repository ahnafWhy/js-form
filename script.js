//Customer information er DOM
let invoiceNo = document.querySelector("#invoiceNo");
let customerName = document.querySelector("#customerName");
let phoneNo = document.querySelector("#phoneNo");
let customerAddress = document.querySelector("#customerAddress");
let paymentMethods = document.querySelectorAll('input[name = "paymentMethod"]');

//ADD ITEM button er DOM
let addItemBtn = document.querySelector("#addItemBtn");

//tax, discount r final-total er DOM
let taxInput = document.querySelector(".tax");
let discountInput = document.querySelector(".discount");
let finalTotalInput = document.querySelector(".final-total");

//Yes & No button er DOM
let confirmBtn = document.querySelector("#confirmBtn");
let cancelBtn = document.querySelector("#cancelBtn");

//product row add howar container & template DOM
let productContainer = document.querySelector("#productContainer");
let productTemplate = document.querySelector("#productTemplate");

//ADD ITEM button a click
addItemBtn.addEventListener("click", function () {
  let newProduct = productTemplate.content.cloneNode(true);
  productContainer.appendChild(newProduct);
});

//'X' button click
productContainer.addEventListener("click", function (event) {
  if (event.target.closest(".cancel-btn")) {
    let cancelButton = event.target.closest(".cancel-btn");
    let productBox = cancelButton.closest(".third-box");
    productBox.remove();
    calculateSubtotal();
  }
});

//product rate X quantity
productContainer.addEventListener("input", function (event) {

  if (event.target.classList.contains("product-rate") || event.target.classList.contains("product-quantity")) {
    let productBox = event.target.closest(".third-box");

    let rate = productBox.querySelector(".product-rate").value;
    let quantity = productBox.querySelector(".product-quantity").value;
    let total = productBox.querySelector(".product-total");

    let rateNumber = Number(rate);
    let quantityNumber = Number(quantity);

    if (rate.trim() === "" || quantity.trim() === "" ||
      !Number.isFinite(rateNumber) || !Number.isFinite(quantityNumber) ||
      rateNumber < 0 || quantityNumber <= 0) {
      total.value = "";
    }
    else {
      total.value = (rateNumber * quantityNumber).toFixed(2);
    }

    calculateSubtotal();
  }
});

function calculateSubtotal() {
  let subtotal = 0;

  let productTotals = productContainer.querySelectorAll(".product-total");

  productTotals.forEach(function (productTotal) {
    subtotal = subtotal + Number(productTotal.value || 0);
  });

  document.querySelector(".subtotal").value = subtotal.toFixed(2);

  calculateFinalTotal();
}

function calculateTax() {
  let subtotal = Number(document.querySelector(".subtotal").value || 0);
  let taxPercentage = Number(taxInput.value || 0);

  let taxAmount = subtotal * taxPercentage / 100;

  return taxAmount;
}

//tax input change hoilei abar final total calculate
taxInput.addEventListener("input", function () {
  calculateFinalTotal();
});


function calculateDiscount() {
  let subtotal = Number(document.querySelector(".subtotal").value || 0);
  let discountPercentage = Number(discountInput.value || 0);

  let discountAmount = subtotal * discountPercentage / 100;

  return discountAmount;
}

//discount input change hoilei abar final total calculate
discountInput.addEventListener("input", function () {
  calculateFinalTotal();
});

function calculateFinalTotal() {
  let subtotal = Number(document.querySelector(".subtotal").value || 0);

  let tax = taxInput.value.trim();
  let discount = discountInput.value.trim();

  if ((tax !== "" &&
    (!Number.isFinite(Number(tax)) || Number(tax) < 0 || Number(tax) > 100)) ||
    (discount !== "" &&
      (!Number.isFinite(Number(discount)) || Number(discount) < 0 || Number(discount) > 100))) {
    finalTotalInput.value = "";
    return;
  }

  let taxAmount = calculateTax();
  let discountAmount = calculateDiscount();

  let finalTotal = subtotal + taxAmount - discountAmount;

  finalTotalInput.value = finalTotal.toFixed(2);
}

//validation part
function validateCustomerInformation() {
  if (invoiceNo.value.trim() === "") {
    alert("Please enter Invoice No.");
    invoiceNo.focus();
    return false;
  }

  if (customerName.value.trim() === "") {
    alert("Please enter Customer Name.");
    customerName.focus();
    return false;
  }

  if (phoneNo.value.trim() === "") {
    alert("Please enter Phone No.");
    phoneNo.focus();
    return false;
  }

  let selectedPayment = false;

  paymentMethods.forEach(function (paymentMethod) {
    if (paymentMethod.checked) {
      selectedPayment = true;
    }
  });

  if (selectedPayment === false) {
    alert("Please select a Payment Method.");
    return false;
  }
  return true;
}

function validateProducts() {
  let productBoxes = productContainer.querySelectorAll(".third-box");

  if (productBoxes.length === 0) {
    alert("Please add at least one product.");
    return false;
  }

  for (let productBox of productBoxes) {
    let productName = productBox.querySelector(".product-name").value;
    let productRate = productBox.querySelector(".product-rate").value;
    let productQuantity = productBox.querySelector(".product-quantity").value;

    if (productName.trim() === "") {
      alert("Please enter Product Name.");
      productBox.querySelector(".product-name").focus();
      return false;
    }

    if (productRate.trim() === "") {
      alert("Please enter Product Rate.");
      productBox.querySelector(".product-rate").focus();
      return false;
    }

    if (productQuantity.trim() === "") {
      alert("Please enter Product Quantity.");
      productBox.querySelector(".product-quantity").focus();
      return false;
    }

    let rate = Number(productRate);
    let quantity = Number(productQuantity);

    if (!Number.isFinite(rate) || rate < 0) {
      alert("Please enter a valid Product Rate.");
      productBox.querySelector(".product-rate").focus();
      return false;
    }

    if (!Number.isFinite(quantity) || quantity <= 0) {
      alert("Please enter a valid Product Quantity.");
      productBox.querySelector(".product-quantity").focus();
      return false;
    }
  }
  return true;
}

function validateTaxAndDiscount() {
  let tax = taxInput.value.trim();
  let discount = discountInput.value.trim();

  if (tax !== "" && (!Number.isFinite(Number(tax)) ||
    Number(tax) < 0 || Number(tax) > 100)) {
    alert("Tax must be between 0 and 100.");
    taxInput.focus();
    return false;
  }

  if (discount !== "" && (!Number.isFinite(Number(discount)) ||
    Number(discount) < 0 || Number(discount) > 100)) {
    alert("Discount must be between 0 and 100.");
    discountInput.focus();
    return false;
  }

  return true;
}

confirmBtn.addEventListener("click", function () {
  if (validateCustomerInformation() === false) {
    return;
  }

  if (validateProducts() === false) {
    return;
  }

  if (validateTaxAndDiscount() === false) {
    return;
  }

  let selectedPayment = "";

  paymentMethods.forEach(function (paymentMethod) {
    if (paymentMethod.checked) {
      selectedPayment = paymentMethod.value;
    }
  });

  let products = [];
  let productBoxes = productContainer.querySelectorAll(".third-box");

  productBoxes.forEach(function (productBox) {
    let productName = productBox.querySelector(".product-name").value;
    let productRate = Number(productBox.querySelector(".product-rate").value);
    let productQuantity = Number(productBox.querySelector(".product-quantity").value);
    let productTotal = Number(productBox.querySelector(".product-total").value);

    let product = {
      name: productName,
      rate: productRate,
      quantity: productQuantity,
      total: productTotal
    };

    products.push(product);
  });

  let invoice = {
    invoiceNo: invoiceNo.value,
    customerName: customerName.value,
    phoneNo: phoneNo.value,
    customerAddress: customerAddress.value,
    paymentMethod: selectedPayment,
    products: products,
    subtotal: Number(document.querySelector(".subtotal").value || 0).toFixed(2),
    tax: Number(taxInput.value || 0),
    discount: Number(discountInput.value || 0),
    total: Number(finalTotalInput.value || 0).toFixed(2)
  };

  console.log(invoice);
});

cancelBtn.addEventListener("click", function () {

  invoiceNo.value = "";
  customerName.value = "";
  phoneNo.value = "";
  customerAddress.value = "";

  paymentMethods.forEach(function (paymentMethod) {
    paymentMethod.checked = false;
  });

  productContainer.innerHTML = "";

  taxInput.value = "";
  discountInput.value = "";

  document.querySelector(".subtotal").value = "";
  finalTotalInput.value = "";
});
