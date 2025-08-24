var countDown = document.getElementById('countdown');
var bgImage = document.getElementById('bg-image');
bgImage.src = './images/image-2.jpg'
var initialCountdown = countDown.innerHTML;
console.log(initialCountdown);
var interval =setInterval(function(){
    initialCountdown = initialCountdown >0 ? initialCountdown -= 1 : 0
    console.log(initialCountdown);
    countDown.innerHTML = initialCountdown;

 var imagePath = initialCountdown % 2 == 0 ? './images/image-1.jpg' : './images/image-2.jpg';
 bgImage.src = imagePath;
 console.log('interval is running');
 if(initialCountdown <= 0){
    clearInterval(interval);
 }
},1000);