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
        await calculateIngredients(orders);
        // display graph
        displayDrinkChart(orders)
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

async function calculateIngredients(orders) {
    const ingredientList = document.getElementById("ingredient-list");
    try {
        const response = await fetch("/api/units");
        if (!response.ok) {
            throw new Error("Unable to revtrieve units"); 

        }
        const units = await response.json();
        const cupML = units.volume_ml.us_cup; 

        const totalOrders = orders.length;
        const icedOrders = orders.filter(
            order => order.temperature === "iced").length;
        const hotOrders = orders.filter(
            order => order.temperature === "hot").length;
        const coffeeOrders = orders.filter(
            order => ["latte","rizzy","brown sugar shaken espresso"]
            .includes(order.drink)).length;
        const matchaOrders = orders.filter(
            order => ["matcha","brown sugar matcha"]
            .includes(order.drink)).length;
        const espressoShots = coffeeOrders *2;
        const coffeeGrams = coffeeOrders *17;
        const matchaGrams = matchaOrders*2;

        const brownSugarOrders = orders.filter(
            order => [
                "brown sugar matcha", "brown sugar shaken espresso", "rizzy"
            ].includes(order.drink)
        ).length;
        const brownSugarTsp = brownSugarOrders *1;
        const brownSugarGrams = brownSugarTsp * units.brownSugar.grams_per_us_teaspoon;

        const oatMilk = orders.filter(
            order => order.milk === "oat milk").length*180;
        const almondMilk = orders.filter(
            order => order.milk === "almond milk").length*180; 
        const twoPercentMilk = orders.filter(
            order => order.milk === "2% milk").length*180;
        const wholeMilk = orders.filter(
            order => order.milk === "whole milk").length*180;
        // // 180ml of milk for 12ozlatte
        const totalMilkML = orders.length *180;
        const totalMilkCups = totalMilkML / cupML;
        // ingredientList.textContent = 
        // "Total milk needed : " + totalMilkCups.toFixed(2) + " cups";

        ingredientList.innerHTML = `
        <div class="ingredient_stats"> 
            <div> 
                <h2>${totalOrders}</h2>
                <p> total orders </p>
            </div>
            <div> 
                <h2>${icedOrders}</h2>
                <p> iced orders </p>
            </div>
            <div> 
                <h2>${hotOrders}</h2>
                <p> hot orders </p>
            </div>
        </div>

        <div class = "ingredient_section"> 
            <h3> coffee and matcha</h3>
            <div class = "ingredient_row"> 
                <span> espresso shots: </span>
                <span> ${espressoShots}</span>
            </div>
            <div class = "ingredient_row"> 
                <span> coffee grounds: </span>
                <span> ${coffeeGrams} g</span>
            </div>
            <div class = "ingredient_row"> 
                <span> matcha powder: </span>
                <span> ${matchaGrams} g</span>
            </div>
        </div>   

        <div class = "ingredient_section"> 
            <h3> sugar needed </h3> 
            <div class = "ingredient_row">
            <span> brown sugar: </span>
            <span> ${brownSugarTsp} tsp (${brownSugarGrams.toFixed(2)} g) </span>
            </div>
        </div> 


        <div class = "ingredient_section"> 
            <h3>milk needed</h3>
            <div class = "ingredient_row"> 
                <span> oat milk</span>
                <span> ${oatMilk} mL : ${(oatMilk/cupML).toFixed(2)} cups</span>
            </div>
            <div class = "ingredient_row"> 
                <span> almond milk</span>
                <span> ${almondMilk} mL : ${(almondMilk/cupML).toFixed(2)} cups</span>
            </div>
            <div class = "ingredient_row"> 
                <span> whole milk</span>
                <span> ${wholeMilk} mL : ${(wholeMilk/cupML).toFixed(2)} cups</span>
            </div>
            <div class = "ingredient_row"> 
                <span> 2% milk</span>
                <span> ${twoPercentMilk} mL : ${(twoPercentMilk/cupML).toFixed(2)} cups</span>
            </div>
        </div>
        <div class = "ingredient_section"> 
            <h3>Total milk needed ${totalMilkCups.toFixed(2)} cups</h3>
        </div> 
    `;
        
    } catch (error) {
        console.error(error);
        ingredientList.textContent = "Unable to calculate ingredients";
    }
}
function displayDrinkChart(orders) {
    const drinkTypes = ["latte", "rizzy", "brown sugar shaken espresso", 
        "matcha", "brown sugar matcha"];
    const drinkCounts = drinkTypes.map (drink => orders.filter(
        order => order.drink === drink
    ).length);
    const canvas = document.getElementById("drink-chart");
    const existingChart = Chart.getChart(canvas); 
    if (existingChart) {
        existingChart.destroy();
    }
    new Chart(canvas, {
        type: "bar", data: {
            labels: drinkTypes, 
            datasets: [{
            label: "Pending orders", data: drinkCounts, 
            backgroundColor:"rgb(100,35,35)", borderRadius:6
            }]

        },
        options: {
            indexAxis :"y", 
            responsive:true,
            maintainAspectRatio :false,
            plugins: {
                legend:{
                    display:false 
                }
            }, 
            scales: {
                x: {
                    beginAtZero:true,
                    ticks: {
                        // only whole numbers
                        stepSize:1 
                    }
                }
            }
        }
    })
}