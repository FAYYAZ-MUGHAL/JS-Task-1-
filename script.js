function review(){
    let table = parseInt(document.getElementById("Table").value);
    let limit = parseInt(document.getElementById("limit").value);
    let resultDiv = document.getElementById("result")
    resultDiv.innerHTML = "";

    for(let i = 1; i <= limit; i++){
    let line = table + 'x' + i + '=' + (table*i);
    resultDiv.innerHTML += line + "<br>";
    }
}