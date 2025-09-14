for (let i = 0; j < 150; j++) {
for (let i = 0; i < 150; i++) {
    divs[i+150*j] = document.createElement('div');
    document.body.appendChild(divs[i+150*j]);
    divs[i+j*150].style.position='relative';
    divs[i+j*150].style.width = '10px';
    divs[i+j*150].style.height = '10px';
    divs[i+j*150].style.backgroundColor = 'rgba(0,0,255,0.5)';
    divs[i+j*150].style.margin = '10px';
    divs[i+j*150].style.left = (i * 10)-17 + 'px';
    divs[i+j*150].style.top = (i * -20)-2990*j + 'px';
}
}