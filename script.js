

const apiUrl = "https://crudcrud.com/api/de1e6757507a4a76b5be5781da72b403/vegetables";


const vegForm = document.getElementById("vegForm");
const vegList = document.getElementById("vegList");
const total = document.getElementById("total");


let vegetables = [];



async function getVegetables() {
    try {
        const response = await fetch(apiUrl);
        vegetables = await response.json();

        displayVegetables();
    } catch (error) {
        console.log("Error fetching vegetables:", error);
    }
}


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

        const response = await fetch(apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newVegetable)
        });

        if (!response.ok) {
            throw new Error("Unable to add vegetable");
        }



        vegForm.reset();

        getVegetables();

    } catch (error) {
        console.log(error);
        alert("Something went wrong!");
    }

});



async function buyVegetable(id) {

    const veg = vegetables.find((item) => item._id === id);

    const buyInput = document.getElementById("buy-" + id);

    const buyQuantity = Number(buyInput.value);

    if (!Number.isInteger(buyQuantity) || buyQuantity <= 0) {

        return;
    }

    if (buyQuantity > veg.quantity) {

        return;
    }

    const remainingQuantity = veg.quantity - buyQuantity;

    try {


        if (remainingQuantity === 0) {

            await fetch(`${apiUrl}/${id}`, {
                method: "DELETE"
            });



        }


        else {

            const updatedVegetable = {
                name: veg.name,
                price: veg.price,
                quantity: remainingQuantity
            };

            await fetch(`${apiUrl}/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(updatedVegetable)
            });



        }

        getVegetables();

    } catch (error) {
        console.log(error);

    }

}



async function deleteVegetable(id) {



    try {

        const response = await fetch(`${apiUrl}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete product");
        }



        getVegetables();

    } catch (error) {
        console.log(error);

    }

}



getVegetables();
