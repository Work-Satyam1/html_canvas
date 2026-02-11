const canvas = document.getElementById("myCanvas");

const context = canvas.getContext('2d');
canvas.style.backgroundColor="yellow";


const width = window.innerWidth;
const height = window.innerHeight;

context.canvas.width=width;
context.canvas.height=height;

//lines draw 
context.beginPath();
context.moveTo(20,20);
context.lineTo(100,120);
context.lineWidth = 10;
context.strokeStyle="red";
context.lineCap = "round"; 

context.stroke();
context.closePath();

// reactangle drow
// 1st method
context.beginPath();
context.strokeStyle="blue";
context.rect(200,300,150,200);
context.stroke();
context.closePath();

//second method
context.beginPath();
context.fillStyle="green";
// context.strokeStyle="white";
context.fillRect(400,500,100,100);
context.closePath();

//third method
context.beginPath();
context.strokeRect(500,200,150,160);
context.closePath();

//clear rect method
context.clearRect(450,550,50,50);

//cricle method 
context.beginPath();
context.arc(150,150,30,0,2*Math.PI);
context.stroke();
context.closePath();
context.beginPath();
context.arc(300,180,40,0,1*Math.PI);
context.strokeStyle="black";
context.fillStyle="purple";
context.fill();
context.stroke();
context.closePath();