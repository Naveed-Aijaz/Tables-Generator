
function generate_table() {
    var start = parseInt(document.getElementById("start").value);
    var end = parseInt(document.getElementById("end").value);
    var table = parseInt(document.getElementById("table").value);
    var output = document.getElementById("output");

    if (isNaN(start) || isNaN(end) || isNaN(table)) {
        output.innerHTML = "<p class='error'>Please enter valid numbers in all fields!</p>";
        return;
    }
    var result = ""

    for (let i = +start; i <= +end; i++) {

        result += `${table}  × ${i} = ${table * i}<br>`
        output.innerHTML = result

    }
}
