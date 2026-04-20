

document.addEventListener('DOMContentLoaded', () => {
    // No need to define the images array as we are directly using the img elements from 
    // the DOM Which is more Dynamic.
    // const images = [
    //     '../images/img1.jpg',
    //     '../images/img2.jpg',
    //     '../images/img3.jpg'
    // ]

    let currentIndex = 0;
    let intervalId;

    const gallery = document.querySelector('.image-gallery');
    const images = document.querySelectorAll('.image-gallery img');
   
    if(intervalId) return; // Prevent multiple intervals if the function is called again

     if(!gallery) {
        console.error('Image gallery container not found.');
        return;
    }
    
    if (images.length === 0) {
        console.error('No images found in the gallery.');
        return;
    }
    
    gallery.style.backgroundImage = `url(${images[0].src})`;
   

    setInterval(() =>{
         currentIndex = (currentIndex + 1) % images.length;
        const imgSrc = images[currentIndex];
        gallery.style.backgroundImage = `url(${imgSrc.src})`;
       
    }, 3000);
   
});