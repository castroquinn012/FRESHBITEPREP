function selectMeal(event){

event.stopPropagation();

document.getElementById("nutrient-info").innerHTML =
"<h3>Meal Added</h3><p>Meal added to your weekly plan.</p>";

showSection('billing');

}

function viewNutrients(mealName) {

    const nutrients = {
        "Grilled Chicken Bowl": {
            calories: "450 cal",
            protein: "40g",
            carbs: "45g",
            fats: "12g"
        },
        "Vegan Salad": {
            calories: "200 cal",
            protein: "38g",
            carbs: "42g",
            fats: "18g"
        },
        "Teriyaki Salmon Bowl": {
            calories: "490 cal",
            protein: "22g",
            carbs: "50g",
            fats: "14g"
        },
        "Chinese Beef and Broccoli": {
            calories: "450 cal",
            protein: "45g",
            carbs: "40g",
            fats: "20g"
        },
        "Avocado Toast": {
            calories: "220 cal",
            protein: "25g",
            carbs: "48g",
            fats: "10g"
        },
        "Chicken Caesar Pasta Salad": {
            calories: "320 cal",
            protein: "35g",
            carbs: "20g",
            fats: "15g"
        },
        "Smoothie Bowl": {
            calories: "300 cal",
            protein: "37g",
            carbs: "44g",
            fats: "11g"
        },
        "Vietnamese Summer Rolls": {
            calories: "450 cal",
            protein: "30g",
            carbs: "55g",
            fats: "9g"
        }
    };

    const meal = nutrients[mealName];

    document.getElementById("nutrient-info").innerHTML = `
        <h3>${mealName}</h3>
        <p><strong>Calories:</strong> ${meal.calories}</p>
        <p><strong>Protein:</strong> ${meal.protein}</p>
        <p><strong>Carbs:</strong> ${meal.carbs}</p>
        <p><strong>Fats:</strong> ${meal.fats}</p>
        <button class="select-btn" style="margin-top:15px;">Add to Plan</button>
    `;
}

function showSection(sectionId) {

    const sections = document.querySelectorAll(".section");

    sections.forEach(section => {
        section.style.display = "none";
    });

    document.getElementById(sectionId).style.display = "block";
}

document.addEventListener("DOMContentLoaded", function() {
    showSection("plans");
});
function selectPlan(plan){

document.getElementById("plan-confirmation").innerHTML =
"You selected: " + plan + " Plan";

showSection('meals');

}

function confirmOrder() {

    const name = document.getElementById("fullname").value;
    const address = document.getElementById("address").value;
    const date = document.getElementById("deliveryDate").value;
    const payment = document.getElementById("paymentMethod").value;

    if (name === "" || address === "" || date === "" || payment === "") {
        alert("Please fill in all delivery details.");
        return;
    }

    document.getElementById("order-confirmation").innerHTML =
        "<strong>Order Confirmed!</strong><br>" +
        "Thank you, " + name + "!<br>" +
        "Delivery Date: " + date + "<br>" +
        "Payment Method: " + payment + " 💚";
}
function toggleLogin() {
    const drawer = document.getElementById("loginDrawer");

    if (drawer.style.right === "0px") {
        drawer.style.right = "-300px";
    } else {
        drawer.style.right = "0px";
    }
}

function loginUser(){

let user = document.getElementById("username").value;
let pass = document.getElementById("password").value;

if(user === "" || pass === ""){
alert("Please enter username and password");
return;
}

alert("Welcome " + user + "!");

document.getElementById("loginDrawer").classList.remove("active");

}




