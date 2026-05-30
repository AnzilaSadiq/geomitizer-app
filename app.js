function calculateRadius(){
    let rad = document.getElementById("rad").value;
    let result = document.getElementById("result");
    let pi = 3.14;
    let circum = 2 * pi * rad;
    let area = circum * pi * rad * rad;

    result.innerHTML = `Radius of circle ${Math.floor(area)}`
    
}