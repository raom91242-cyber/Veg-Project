const apiUrl = "https://crudcrud.com/api/de1e6757507a4a76b5be5781da72b403/vegetables";

const vegForm = document.getElementById("vegForm");
const vegList = document.getElementById("vegList");
const total = document.getElementById("total");

let vegetables = [];


// GET - Fetch vegetables
async function getVegetables() {
    try {
        const response = await axios.get(apiUrl);

        vegetables = response.data;

        displayVegetables();

    } catch (error) {
        console.log(error);
    }
}


// Display vegetables
function displayVegetables() {

    vegList.innerHTML = "";

    vegetables.forEach((veg) => {

        vegList.innerHTML += `
            <div class="product">

                <div class="veg-info">
                    <h3>${veg.name}</h3>
                    <p>₹${veg.price} / KG</p>
                    <p>${veg.quantity} KG Available</p>
                </div>

                <input
                    type="number"
                    id="buy-${veg._id}"
                    placeholder="Quantity"
                    min="1"
                    max="${veg.quantity}"
                >

                <button onclick="buyVegetable('${veg._id}')">
                    Buy
                </button>

                <button class="delete-btn"
                    onclick="deleteVegetable('${veg._id}')">
                    Delete
                </button>

            </div>
        `;

    });

    total.innerText = vegetables.length;
}


// POST - Add vegetable
vegForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const name = document.getElementById("vegName").value;
    const price = Number(document.getElementById("vegPrice").value);
    const quantity = Number(document.getElementById("vegQuantity").value);

    if (!name.trim() || price <= 0 || quantity <= 0) {
        alert("Please enter valid details");
        return;
    }

    const newVegetable = {
        name: name,
        price: price,
        quantity: quantity
    };

    try {

        await axios.post(apiUrl, newVegetable);

        vegForm.reset();

        getVegetables();

    } catch (error) {
        console.log(error);
        alert("Something went wrong!");
    }

});


// Buy vegetable
async function buyVegetable(id) {

    const veg = vegetables.find((item) => item._id === id);

    const buyInput = document.getElementById("buy-" + id);

    const buyQuantity = Number(buyInput.value);

    if (!Number.isInteger(buyQuantity) || buyQuantity <= 0) {
        alert("Enter a valid quantity");
        return;
    }

    if (buyQuantity > veg.quantity) {
        alert("Not enough quantity available");
        return;
    }

    const remainingQuantity = veg.quantity - buyQuantity;

    try {

        if (remainingQuantity === 0) {

            // DELETE - Remove vegetable
            await axios.delete(`${apiUrl}/${id}`);

        } else {

            // PUT - Update vegetable
            const updatedVegetable = {
                name: veg.name,
                price: veg.price,
                quantity: remainingQuantity
            };

            await axios.put(`${apiUrl}/${id}`, updatedVegetable);

        }

        getVegetables();

    } catch (error) {
        console.log(error);
    }

}


// DELETE - Remove vegetable
async function deleteVegetable(id) {

    try {

        await axios.delete(`${apiUrl}/${id}`);

        getVegetables();

    } catch (error) {
        console.log(error);
    }

}


// Initial GET request
getVegetables();
