function calculate() {

    let p1 = parseFloat(document.getElementById("p1").value);
    let v1 = parseFloat(document.getElementById("v1").value);
    let v2 = parseFloat(document.getElementById("v2").value);
    let n = parseFloat(document.getElementById("n").value);

    if (isNaN(p1) || isNaN(v1) || isNaN(v2) || isNaN(n)) {
        alert("Please enter all values.");
        return;
    }

    if (v1 <= 0 || v2 <= 0 || p1 <= 0) {
        alert("Values must be greater than zero.");
        return;
    }

    let p2 = p1 * Math.pow((v1 / v2), n);

    let work;

    if (n == 1) {
        work = p1 * v1 * Math.log(v2 / v1);
    } else {
        work = ((p2 * v2) - (p1 * v1)) / (1 - n);
    }

    document.getElementById("output").value =
`POLYTROPIC PROCESS RESULTS

Initial Pressure (P1) : ${p1.toFixed(2)} kPa

Initial Volume (V1) : ${v1.toFixed(4)} m³

Final Volume (V2) : ${v2.toFixed(4)} m³

Polytropic Index (n) : ${n}

Final Pressure (P2) : ${p2.toFixed(2)} kPa

Boundary Work : ${work.toFixed(3)} kJ`;

    drawGraph(p1, v1, v2, n);

}

function clearAll(){

    document.getElementById("p1").value = "";
    document.getElementById("v1").value = "";
    document.getElementById("v2").value = "";
    document.getElementById("n").value = "";
    document.getElementById("output").value = "";

    let canvas=document.getElementById("graph");
    let ctx=canvas.getContext("2d");
    ctx.clearRect(0,0,canvas.width,canvas.height);

}

function drawGraph(p1,v1,v2,n){

    let canvas=document.getElementById("graph");
    let ctx=canvas.getContext("2d");

    ctx.clearRect(0,0,canvas.width,canvas.height);

    ctx.beginPath();

    ctx.moveTo(50,350);
    ctx.lineTo(650,350);

    ctx.moveTo(50,350);
    ctx.lineTo(50,50);

    ctx.stroke();

    ctx.font="18px Arial";
    ctx.fillText("Volume",300,390);

    ctx.save();
    ctx.translate(20,220);
    ctx.rotate(-Math.PI/2);
    ctx.fillText("Pressure",0,0);
    ctx.restore();

    ctx.beginPath();

    let first=true;

    for(let i=0;i<=100;i++){

        let V=v1+(v2-v1)*i/100;

        let P=p1*Math.pow(v1/V,n);

        let x=50+(V/v2)*550;
        let y=350-(P/p1)*250;

        if(first){
            ctx.moveTo(x,y);
            first=false;
        }
        else{
            ctx.lineTo(x,y);
        }

    }

    ctx.lineWidth=2;
    ctx.stroke();

}