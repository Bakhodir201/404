const addBtn = document.getElementById("addBtn")
const parent = document.getElementById("parent")

const input1 = document.getElementById("input1")
const input2 = document.getElementById("input2")
const input3 = document.getElementById("input3")

async function getData() {
    const request = await fetch("http://localhost:5000/products")
    const response = await request.json()
    renderData(response)
}

function renderData(products) {
    parent.innerHTML = ""

    products.forEach(item => {
        const div = document.createElement("div")

        div.innerHTML = `
            <div class="card bg-base-100 shadow-sm border">
                <div class="card-body">
                    <h2 class="card-title">${item.name}</h2>
                    <p>${item.desc}</p>
                    <div class="card-actions justify-end">
                        <button class="btn btn-primary">${item.price}</button>
                    </div>
                </div>
            </div>
        `

        parent.appendChild(div)
    })
}

addBtn.addEventListener("click", async () => {
    const newItem = {
        name: input1.value,
        price: input2.value,
        desc: input3.value
    }

    await fetch("http://localhost:5000/products", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newItem)
    })

    input1.value = ""
    input2.value = ""
    input3.value = ""

    my_modal_1.close()

    getData()
})

getData()