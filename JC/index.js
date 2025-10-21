
var ProductNameinput = document.getElementById("ProductName")
var ProductPriceinput = document.getElementById("ProductPrice")
var ProductCategoryinput = document.getElementById("ProductCategory")
var ProductDescriptioninput = document.getElementById("ProductDescription")
var productImageinput = document.getElementById("ProductImage")
var SearchInputs = document.getElementById("ProductSearchInput")


var addBtn = document.getElementById("addBtn")
var updateBtn = document.getElementById("updateBtn")

// console.log( ProductNameinput , ProductPriceinput , ProductCategoryinput , ProductDescriptioninput);

var temp

var products = []

var regex = {
    ProductName: {
        value: /^[A-Z][a-z]{2,}$/,
        isvalid: false
    },
    ProductPrice: {
        value: /^(?:[1-9]|[1-9][0-9]|[1-9][0-9]{2}|1000)$/,
        isvalid: false
    },
    ProductCategory: {
        value: /^(mobile|tv|screen|laptop|playstation|camera|pc)$/i,
        isvalid: false
    },
    ProductDescription: {
        value: /.{2,50}/,
        isvalid: false
    }
}

if (localStorage.getItem("products") !== null) {
    products = JSON.parse(localStorage.getItem("products"))
    displayProducts(products)
}

function addProduct() {

    var product = {
        id: products.length,
        name: ProductNameinput.value,
        price: ProductPriceinput.value,
        Category: ProductCategoryinput.value,
        description: ProductDescriptioninput.value,
        image: productImageinput.files[0]?.name
    }

    products.push(product)

    displayProducts(products)
    localStorage.setItem("products", JSON.stringify(products))
}


function displayProducts(list) {

    

    var cartona = ''

    for (var i = 0; i < list.length; i++) {
        if (SearchInputs.value == "") {
            list[i].newName = null
        }
    }

    for (var i = 0; i < products.length; i++) {

        cartona += `
        
        <tr>
                        <th scope="row">${i + 1}</th>
                        <td><img src="image/${list[i].image ? list[i].image : "not found.jpg"}" style="width : 50px" alt=""></td>
                        <td>${list[i].newName ? list[i].newName : list[i].name }</td>
                        <td>${list[i].price}</td>
                        <td>${list[i].Category}</td>
                        <td>${list[i].description}</td>
                        <td>
                            <button onclick="deleteProduct(${list[i].id})" class="btn btn-danger"> <i class="fa-solid fa-trash"></i>Delete</button>
                            <button class="btn btn-success" onclick = "fillupdateInputs(${i})"> <i class="fa-solid fa-pen"></i>update</button>
                        </td>
                    </tr>
        
        `
    }
    document.getElementById("myBody").innerHTML = cartona
}

function deleteProduct(id) {

    // products.splice(index, 1)
    // displayProducts(products)
    // localStorage.setItem("products", JSON.stringify(products))

    for (var i = 0; i < products.length; i++) {
        if (id == products[i].id) {
            products.splice(i, 1)
            displayProducts(products)
            localStorage.setItem("products", JSON.stringify(products))
            break

        }
    }
}

function fillupdateInputs(index) {

    temp = index
    ProductNameinput.value = products[index].name
    ProductPriceinput.value = products[index].price
    ProductCategoryinput.value = products[index].Category
    ProductDescriptioninput.value = products[index].description
    products[temp].image = productImageinput.files[0]?.name

    addBtn.classList.add("d-none")
    updateBtn.classList.replace("d-none", "d-block")
}

function updateproduct() {

    products[temp].name = ProductNameinput.value
    products[temp].price = ProductPriceinput.value
    products[temp].Category = ProductCategoryinput.value
    products[temp].description = ProductDescriptioninput.value

    displayProducts(products)

    localStorage.setItem("products", JSON.stringify(products))

    addBtn.classList.replace("d-none", "d-block")
    updateBtn.classList.replace("d-block", "d-none")
}

function clearForm() {
    ProductNameinput.value = ''
    ProductPriceinput.value = ''
    ProductCategoryinput.value = ''
    ProductDescriptioninput.value = ''
    productImageinput.value = ''
}


function validateproductinputs(element) {
    elementinput = element
    if (regex[element.id].value.test(element.value)) {
        element.classList.add("is-valid")
        element.classList.remove("is-invalid")
        regex[element.id].isvalid = true
    } else {
        element.classList.add("is-invalid")
        element.classList.remove("is-valid")
        regex[element.id].isvalid = false
    }

    if (element.value == "") {
        element.classList.remove("is-invalid")
        element.classList.remove("is-valid")
    }

    toggleBtn()
}

function toggleBtn() {
    if (
        regex.ProductName.isvalid && regex.ProductPrice.isvalid && regex.ProductCategory.isvalid && regex.ProductDescription.isvalid) {
        addBtn.disabled = false
    } else {
        addBtn.disabled = true
    }
}

function searchProducts(term) {


    if (term == "") {
        displayProducts(products)
        return
    }
    var searchItems = []

    for (var i = 0; i < products.length; i++){
        if (products[i].name.toLowerCase().includes(term.toLowerCase()) == true) {
            products[i].newName = products[i].name.replace(term,`<span class = "text-danger">${term}</span>`)
            searchItems.push(products[i])
        }
    }

    displayProducts(searchItems)
}