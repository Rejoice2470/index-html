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

           // Session 2 Lesson 12: Events and form validation 
           const contactForm = document.getElementById('contact-form'); 
           const formFeedback = document.getElementById('form-feedback'); 
           contactForm.addEventListener('submit', (event) =>{
             event.preventDefault(); // Prevent default page refresh 
             
             // Retrieve form input values (Session 2 Lesson 08 - Variables &amp; Data)
              const nameInput = document.getElementById('user-name').value.trim();
               const emailInput = document.getElementById('user-email').value.trim();
               
               if (nameInput && emailInput) { 
                formFeedback.textContent = `Thank you, ${nameInput}! Your message has been sent successfully.`;
                 formFeedback.style.color = '#28a745';
                  contactForm.reset();
                 } else {
                     formFeedback.textContent = 'Please fill out all required fields.'; 
                     formFeedback.style.color = '#dc3545'; 
                    }
                 });
                 
         