  function addNumber(num){
        document.getElementById("display").value += num;
    }
    function addOperator(operator){
        document.getElementById("display").value += operator;
    }
    function calculate(){
    let expression = document.getElementById("display").value;

    try{
        let result = eval(expression);

        if(result === undefined){
            throw "error";
        }

        document.getElementById("display").value = result;
    } catch {
        document.getElementById("display").value = "Error";
    }
}
    document.addEventListener("keydown", function(event){
    let key = event.key;

    if(!isNaN(key) || key === "+" || key === "-" || key === "*" || key === "/"){
        document.getElementById("display").value += key;
    }

    if(key === "Enter"){
        calculate();
    }

    if(key === "Backspace"){
        let current = document.getElementById("display").value;
        document.getElementById("display").value = current.slice(0, -1);
    }
});
function clearDisplay(){
    document.getElementById("display").value = "";
}