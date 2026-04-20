function loadHeaderFooter(id, file) {
    // Implementation for loading header and footer
    fetch(file)
        .then(response => response.text())
        .then(data => {
            document.getElementById(id).innerHTML = data;
        })
        .catch(error => console.error('Error loading file:', error));
}

// ----Load header and footer on page load---
document.addEventListener('DOMContentLoaded', () => {
    loadHeaderFooter('header-placeholder', '../templates/testnavbar.html');
    loadHeaderFooter('footer-placeholder', '../templates/footer.html');
});

// function myFunction() {
//   var x = document.getElementById("myTopnav");
//   if (x.className === "topnav") {
//     x.className += " responsive";
//   } else {
//     x.className = "topnav";
//   }
// }





