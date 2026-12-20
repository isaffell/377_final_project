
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
        // sweet alert js 
        Swal.fire({
            title: "order placed!",
            text: "your drink is in the queue. See you at WMT!",
            icon:"success",
            background: "rgb(238,209,219)",
            color: "rgb(100,35,35)",
            confirmButtonColor: "rgb(100,35,35)",
            confirmButtonText: "thank you!"
        });


        form.reset();
        
    } catch (error) {
        console.error(error);
        Swal.fire({ 
        title: "unable to place order!",
            text: "please try again!",
            icon:"error",
            background: "rgb(238,209,219)",
            color: "rgb(100,35,35)",
            confirmButtonColor: "rgb(100,35,35)",
            confirmButtonText: "thank you!"

    });
    }
});