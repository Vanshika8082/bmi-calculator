document.getElementById("calc-butt").addEventListener("click",function (e){
    e.preventDefault();
    let height = parseFloat(document.getElementById("height").value);
let weight = parseFloat(document.getElementById("weight").value);
let result = document.getElementById("result");

if(weight<=0 || height<=0 ||!height ||!weight){
    result.innerText = "Add a valid height and weight";
    result.style.backgroundColor="gray";
    return;
}
// height cms to m
height = height*0.01;
let bmi = weight/(height*height);
bmi = bmi.toFixed(1);

if(bmi<18.5){
    result.innerText = `BMI = ${bmi} Underweight - You might need to gain some weight for better health.`;
    result.style.backgroundColor = "blue";
}
else if(bmi >= 18.5 && bmi < 25){
    result.innerText = `BMI = ${bmi} Normal - Great! Maintain your current lifestyle.`;
    result.style.backgroundColor = "green";
}
else if(bmi >= 25 && bmi < 30){
    result.innerText = `BMI = ${bmi} Overweight - Consider more physical activity and balanced diet.`;
    result.style.backgroundColor = "orange";
}
else{
    result.innerText = `BMI = ${bmi} Obese - High risk. Consult a health professional.`;
    result.style.backgroundColor = "red";
}
});

document.querySelector("nav button").addEventListener("click",function(){
    document.querySelector("form").reset();
    result.innerText = "RESULT WILL BE SHOWN HERE";
    result.style.backgroundColor = "";
})