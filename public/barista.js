// fetching barista orders

async function getOrders(){
    const orderList = document.getElementById("order-list");
    try {
        const response = await fetch("/api/orders");
        if(!response.ok){
            throw new Error ("Unable to retrieve order");
        }
        const orders = await response.json();
        orderList.replaceChildren();
        orders.forEach(order => {
            const card = document.createElement("div");
            card.className= "order_card";

            const name = document.createElement("h3");
            name.textContent = order.name;

            const drink = document.createElement("p");
            drink.textContent = order.temperature + " " + order.drink;

            const milk = document.createElement("p");
            milk.textContent = order.milk;

            const syrup = document.createElement("p");
            syrup.textContent = "Syrup: " + (order.syrup || "None");

            const notes = document.createElement("p");
            notes.textContent = "Notes/Allergies: " + (order.notes || "None");

            const completeButton = document.createElement("button");
            completeButton.textContent = "complete";
            completeButton.className = "complete_button";
            completeButton.addEventListener("click", () => {
                completeOrder(order.id);
            })
            
            // order card
            card.append(name, drink, milk, syrup, notes, completeButton);
            orderList.appendChild(card);

        });
    }catch (error){
        orderList.textContent = "Unable to retrieve order";
    }
}
getOrders();

async function completeOrder(id){
    try {
        const response = await fetch(`/api/orders/${id}`,
        { method: "PATCH"

        });
    if(!response.ok){
            throw new Error ("Unable to complete order");
        }
    getOrders();

    }catch (error){
        console.error(error)
        alert("Unable to complete order");
    }
}
