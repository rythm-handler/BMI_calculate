function calcBMI() {
    let w = document.getElementById("weight").value;
    let h = document.getElementById("height").value / 100;

    if (w && h) {
        let bmi = (w / (h * h)).toFixed(2);
        let msg = "";

        if(bmi < 18.5){
             msg = "Underweight";
        } else if (bmi < 25){
             msg = "Normal";
        }
        else if (bmi < 30){
             msg = "Overweight";
        }
        else{ 
            msg = "Obese";
        }

        let result = document.getElementById("result");
        result.classList.remove("d-none");
        result.innerHTML = `BMI: <b>${bmi}</b> (${msg})`;
    } else {
        alert("Please enter valid weight and height!");
    }
}
