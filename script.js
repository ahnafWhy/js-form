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


let productContainer = document.querySelector("#productContainer");
let productTemplate = document.querySelector("#productTemplate");

addItemBtn.addEventListener("click", function () {
  let newProduct = productTemplate.content.cloneNode(true);
  productContainer.appendChild(newProduct);
});

productContainer.addEventListener("click", function (event) {
  if (event.target.closest(".cancel-btn")) {
    let cancelButton = event.target.closest(".cancel-btn");
    let productBox = cancelButton.closest(".third-box");
    productBox.remove();

    calculateSubtotal();
  }
});

productContainer.addEventListener("input", function (event) {
  if (event.target.classList.contains("product-rate") ||
    event.target.classList.contains("product-quantity")) {

    let productBox = event.target.closest(".third-box");

    let rate = productBox.querySelector(".product-rate").value;
    let quantity = productBox.querySelector(".product-quantity").value;
    let total = productBox.querySelector(".product-total");

    if (rate === "" || quantity === "") {
      total.value = "";
    } else {
      total.value = Number(rate) * Number(quantity);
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

  document.querySelector(".subtotal").value = subtotal;

  calculateFinalTotal();
}

function calculateTax() {
  let subtotal = Number(document.querySelector(".subtotal").value || 0);
  let taxPercentage = Number(taxInput.value || 0);

  let taxAmount = subtotal * taxPercentage / 100;

  return taxAmount;
}

taxInput.addEventListener("input", function () {
  calculateFinalTotal();
});

function calculateDiscount() {
  let subtotal = Number(document.querySelector(".subtotal").value || 0);
  let discountPercentage = Number(discountInput.value || 0);

  let discountAmount = subtotal * discountPercentage / 100;

  return discountAmount;
}

discountInput.addEventListener("input", function () {
  calculateFinalTotal();
});

function calculateFinalTotal() {
  let subtotal = Number(document.querySelector(".subtotal").value || 0);
  let taxAmount = calculateTax();
  let discountAmount = calculateDiscount();

  let finalTotal = subtotal + taxAmount - discountAmount;

  finalTotalInput.value = finalTotal;
}

confirmBtn.addEventListener("click", function () {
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
    subtotal: Number(document.querySelector(".subtotal").value || 0),
    tax: Number(taxInput.value || 0),
    discount: Number(discountInput.value || 0),
    total: Number(finalTotalInput.value || 0)
  };

  console.log(invoice);

});