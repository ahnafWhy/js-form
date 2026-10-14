let invoiceNo = document.querySelector("#invoiceNo");
let customerName = document.querySelector("#customerName");
let phoneNo = document.querySelector("#phoneNo");
let customerAddress = document.querySelector("#customerAddress");

let paymentMethods = document.querySelectorAll('input[name = "paymentMethod"]');

let addItemBtn = document.querySelector("#addItemBtn");

let confirmBtn = document.querySelector("#confirmBtn");
let cancelBtn = document.querySelector("#cancelBtn");


let productContainer = document.querySelector("#productContainer");

addItemBtn.addEventListener("click", function () {

    let newProduct = document.createElement("div");

    newProduct.className = "row justify-content-center";

    newProduct.innerHTML = `
    <div class="col-12">
      <div class="third-box">

        <button type="button" class="cancel-btn">
          <svg xmlns="http://www.w3.org/2000/svg"
               width="30" height="24"
               fill="currentColor"
               class="bi bi-x-square-fill"
               viewBox="0 0 16 16">
            <path d="M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm3.354 4.646L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 1 1 .708-.708"/>
          </svg>
        </button>

        <div class="form-data">
          <label class="label">Name:</label>
          <input type="text" class="input-size2 product-name">
        </div>

        <div class="form-data">
          <label class="label">Rate:</label>
          <input type="number" min="0" class="input-size2 product-rate">
        </div>

        <div class="form-data">
          <label class="label">Quantity:</label>
          <input type="number" min="0" class="input-size2 product-quantity">
        </div>

        <div class="form-data">
          <label class="label">Total:</label>
          <input type="text" class="input-size2 product-total" readonly>
        </div>

      </div>
    </div>
  `;
    productContainer.appendChild(newProduct);
});

let 
