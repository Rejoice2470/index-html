// Session 2 Lessons 8 &amp; 11: DOM selection &amp; Event Handling
 document.addEventListener('DOMContentLoaded', () => {
     const themeToggleBtn = document.getElementById('theme-toggle'); 
     
     // Theme toggle function (Session 2 Lesson 09 - Functions &amp; Decisions)
       themeToggleBtn.addEventListener('click', () => { 
        document.body.classList.toggle('dark-mode'); 
        const isDarkMode = document.body.classList.contains('dark-mode');
         themeToggleBtn.textContent = isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode';
       })});
      
       // Session 2 Lesson 10 &amp; 11: Arrays, Objects, &amp; DOM manipulation
        const skillItems = document.querySelectorAll('.skill-item');
        
        skillItems.forEach((item) => {
             item.addEventListener('click', () => {
                 item.classList.toggle('active'); 
                });
             });
         