let count=0;
let container = document.querySelector('.container');
let x =setInterval(()=>{
    createItem();
} , 50);
function createItem(){
    let myImage = document.createElement('img');
    myImage.setAttribute('src' ,'chicken.png');
    myImage.style.width='60px';
    container.append(myImage);
    count++;
    if(count==100){
        clearInterval(x)
    }
}