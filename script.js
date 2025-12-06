
 function calculate3(){
    let a = parseFloat(document.getElementById("per1").value);
    let b = parseFloat(document.getElementById("per2").value);
    let c = parseFloat(document.getElementById("per3").value);



    let d = parseFloat(document.getElementById("meal1").value);
    let e = parseFloat(document.getElementById("meal2").value);
    let f = parseFloat(document.getElementById("meal3").value);


    let g = parseFloat(document.getElementById("bill1").value);
    let h = parseFloat(document.getElementById("bill2").value);
    let i = parseFloat(document.getElementById("bill3").value);



    let market = a+b+c;
    let meal = d+e+f;
    let mealrate = market/meal;
    let bill3 = g+h+i;
    let bill = bill3/3;
    let shuvocost = mealrate*d;
    let swarupcost = mealrate*e;
    let rupomcost = mealrate*f;

    let ashuvo = a-shuvocost-bill;
    let aswarup = b-swarupcost-bill;
    let arupom = c-rupomcost-bill;

    let shuvoa = ashuvo+g;
    let swarupa = aswarup+h;
    let rupoma = arupom+i;


    document.getElementById("result").innerText = market;
    document.getElementById("total").innerText = meal;
    
    document.getElementById("meal_rate").innerText = mealrate;
    
    document.getElementById("shuvo_cost").innerText = shuvoa;
    document.getElementById("swarup_cost").innerText = swarupa;
    document.getElementById("rupom_cost").innerText = rupoma;

 }


 function downloadExcel() {
    const wb = XLSX.utils.book_new();

    const data = [
        ["Name", "Market", "Meal", "Bill", "Payable"],
        ["Shuvo", document.getElementById("per1").value, document.getElementById("meal1").value, document.getElementById("bill1").value, document.getElementById("shuvo_cost").innerText],
        ["Swarup", document.getElementById("per2").value, document.getElementById("meal2").value, document.getElementById("bill2").value, document.getElementById("swarup_cost").innerText],
        ["Rupom", document.getElementById("per3").value, document.getElementById("meal3").value, document.getElementById("bill3").value, document.getElementById("rupom_cost").innerText],
        [],
        ["Total Market", document.getElementById("result").innerText],
        ["Total Meal", document.getElementById("total").innerText],
        ["Meal Rate", document.getElementById("meal_rate").innerText],
    ];

    const ws = XLSX.utils.aoa_to_sheet(data);
    XLSX.utils.book_append_sheet(wb, ws, "Monthly Cost");

    XLSX.writeFile(wb, "Monthly_Cost_Calculation.xlsx");
}
