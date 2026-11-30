let input = document.getElementById("inputBox");
let buttons = document.querySelectorAll("button");



let string = "";
const operators = ["+", "-", "*", "/", "%"];
let arr = Array.from(buttons);
arr.forEach(button => {
    button.addEventListener("click" , (e) => {
      if(e.target.innerHTML == "="){
       if (!string) return;
try {
    let result = eval(string);
    if (!Number.isFinite(result)) {
        string = "";
        input.value = "Error";
        return;
    }
    string = String(result);
    input.value = string;
} catch {
    string = "";
    input.value = "Error";
}





    }

    else if (e.target.innerHTML == "AC"){
        string = "";
        input.value = string;
    }
    else if(e.target.innerHTML == "DEL") {
         string = string.substring(0, string.length-1);
         input.value = string ;
    }
    else if (operators.includes(e.target.innerHTML)) {
    let lastChar = string.slice(-1);
    if (!string && e.target.innerHTML !== "-") return;
    if (operators.includes(lastChar)) {
        string = string.slice(0, -1) + e.target.innerHTML;
    } else {
        string += e.target.innerHTML;
    }
    input.value = string;
}
    else {
        string += e.target.innerHTML;
        input.value = string;
    }




    })
})
