const div = [];
for (let j = 0; j < 75; j++) {
for (let i = 0; i < 150; i++) {
    div[i+150*j] = document.createElement('div');
    document.body.appendChild(div[i+150*j]);
    div[i+j*150].style.position='relative';
    div[i+j*150].style.width = '10px';
    div[i+j*150].style.height = '10px';

let gr=1;
div[490].style.width = '120px';
div[490].style.height = '200px';
div[490].style.backgroundImage='url("bbf97c55-b29b-4a5f-9e3a-b1e37e6683f4.png")';
div[490].style.backgroundSize='120px 200px';
let d =490;    div[i+j*150].style.margin = '10px';
    div[i+j*150].style.left = (i * 10)-17 + 'px';
    div[i+j*150].style.top = (i * -20)-2990*j-10 + 'px';
}
}
document.addEventListener('keypress', function(event) {
let key = event.key;
div[d].style.width = '10px';
div[d].style.height = '10px';
div[d].style.backgroundImage='url("")';
div[d].style.backgroundSize='10px 10px';
if(key=='d'){
d=d+1;
}
if(key=='a'){
d=d-1;
}
if(key=='w'){
d=d-150;
}
if(key=='s'){
d=d+150;
}

div[d].style.width = '120px';
div[d].style.height = '200px';
div[d].style.backgroundImage='url("bbf97c55-b29b-4a5f-9e3a-b1e37e6683f4.png")';
div[d].style.backgroundSize='120px 200px';

});