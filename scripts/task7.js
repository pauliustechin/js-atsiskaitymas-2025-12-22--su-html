const myForm = document.getElementById("form");

myForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const mySelect = document.getElementById("temp-type");
    let myValue = mySelect.value;
    console.log(myValue);


    const number = parseInt(document.getElementById("number").value);
    const resultDiv = document.getElementById("result");
    let temp = 0;

    if(myValue === "celsius"){
        temp = (number * (9/5)) + 32;
        resultDiv.innerHTML = `${temp} Farenheit`;
    }
    else if(myValue === "fahrenheit"){
        temp = (number-32) / (9/5);
        resultDiv.innerHTML = `${temp} Celsius`;
    }
})