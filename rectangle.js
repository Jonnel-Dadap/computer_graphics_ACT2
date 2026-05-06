
var canvas = document.getElementById('Jonnelart1');
var Jonnel = canvas.getContext('2d');
var s = 5;

function actwo(x, y, w, h, color){
    Jonnel.fillStyle = color;
    Jonnel.fillRect(x * s, y * s, w * s, h * s);
}

actwo(5, 7, 10, 6, '#000000');
actwo(6, 8, 8, 4, '#d9e991');

actwo(2, 0, 1, 10, '#000');
actwo(2, 9, 3, 1, '#000');

actwo(17, 0, 1, 10, '#000');
actwo(15, 9, 3, 1, '#000');