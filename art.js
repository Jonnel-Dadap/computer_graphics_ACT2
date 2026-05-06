var canvas = document.getElementById('Jonnelart');
var Jonnel = canvas.getContext('2d');
var s = 5;

function actwo(x, y, w, h, color){
    Jonnel.fillStyle = color;
    Jonnel.fillRect(x * s, y * s, w * s, h * s);
}

actwo(0, 0, 5, 1, '#000');
actwo(2, 1, 5, 1, '#2b3001');
actwo(4, 2, 5, 1, '#404701');
actwo(6, 3, 5, 1, '#677201');
actwo(8, 4, 5, 1, '#879602');
actwo(10, 5, 5, 1, '#a2b402');
actwo(12, 6, 5, 1, '#c2d800');
actwo(14, 7, 5, 1, '#e6ff04');
actwo(16, 8, 5, 1, '#fbff04');


actwo(10,8,1,4, '#00f100fb');
actwo(11.5,8,0.50,4, '#008000fb');
actwo(12.5,8,0.25,4, '#001600fb');


actwo(9,8,0.50,4, '#008000fb');
actwo(8.3,8,0.25,4, '#001600fb');

actwo(0, 11, 5, 1, '#fbff04');
actwo(2, 12, 5, 1, '#e6ff04');
actwo(4, 13, 5, 1, '#c2d800');
actwo(6, 14, 5, 1, '#a2b402');
actwo(8, 15, 5, 1, '#879602');
actwo(10, 16, 5, 1, '#677201');
actwo(12, 17, 5, 1, '#404701');
actwo(14, 18, 5, 1, '#2b3001');
actwo(16, 19, 5, 1, '#000'); 