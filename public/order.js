
const form = document.getElementById("drink-order");
form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const order = Object.fromEntries(formData);

    try {
        const response = await fetch("/api/orders", {
            method: "POST", headers: {
                "Content-Type": "application/json"
                
            }, body: JSON.stringify(order) 
        });
        if (!response.ok) {
            throw new Error("Unable to place order");
        }
        alert ("Order is placed!");
        form.reset();
    } catch (error) {
        console.error(error);
        alert("Unable to place order");
    }
});