
document.addEventListener('DOMContentLoaded', () => {
      const navToggle = document.querySelector('.navbar-toggler');
      const navLinks = document.querySelector('.nav-links');
      if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
          navLinks.classList.toggle('active');
          const icon = navToggle.querySelector('i');
          if (icon) {
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
          }
        });
      }
});

// document.addEventListener('DOMContentLoaded', () => {

    

    // --- Footer Current Year ---
    // const currentYearSpan = document.getElementById('current-year');
    // if (currentYearSpan) {
    //     currentYearSpan.textContent = new Date().getFullYear();
    // }

    

    // --- Mock Dashboard Tab Switching ---
    // const tabButtons = document.querySelectorAll('.dashboard-tabs .tab-button');
    // const tabContents = document.querySelectorAll('.dashboard-content .tab-content');

    // if (tabButtons.length > 0 && tabContents.length > 0) {
    //     tabButtons.forEach(button => {
    //         button.addEventListener('click', () => {
    //             const targetTab = button.getAttribute('data-tab');

    //             // Deactivate all buttons and contents
    //             tabButtons.forEach(btn => btn.classList.remove('active'));
    //             tabContents.forEach(content => {
    //                 content.classList.remove('active');
    //                 content.style.display = 'none'; // Hide content
    //             });

    //             // Activate the clicked button and corresponding content
    //             button.classList.add('active');
    //             const activeContent = document.getElementById(`${targetTab}-content`);
    //             if (activeContent) {
    //                 activeContent.classList.add('active');
    //                 activeContent.style.display = 'block'; // Show content
    //             }
    //         });
    //     });
    // }

// }); // End DOMContentLoaded

// // --- Admin Panel Functionality ---
// document.addEventListener('DOMContentLoaded', () => {

//     // Check if we are on the admin page
//     const adminPanel = document.querySelector('.admin-panel');
//     if (adminPanel) {

//         const sidebarLinks = adminPanel.querySelectorAll('.sidebar-nav .nav-link:not(.logout-link)');
//         const contentSections = adminPanel.querySelectorAll('.admin-content-area .admin-content');
//         const menuToggle = document.getElementById('admin-menu-toggle');
//         const sidebar = adminPanel.querySelector('.admin-sidebar');

//         // --- Sidebar Navigation ---
//         sidebarLinks.forEach(link => {
//             link.addEventListener('click', (event) => {
//                 event.preventDefault(); // Prevent default anchor behavior

//                 const targetId = link.getAttribute('href').substring(1); // Get ID like 'dashboard-content'
//                 const targetSection = document.getElementById(targetId);

//                 // Deactivate all links and sections
//                 sidebarLinks.forEach(l => l.classList.remove('active'));
//                 contentSections.forEach(section => {
//                     section.classList.remove('active');
//                     section.style.display = 'none'; // Hide section
//                 });

//                 // Activate clicked link and target section
//                 link.classList.add('active');
//                 if (targetSection) {
//                     targetSection.classList.add('active');
//                     targetSection.style.display = 'block'; // Show section
//                 }

//                  // Close sidebar on mobile after clicking a link
//                  if (window.innerWidth <= 768 && sidebar.classList.contains('open')) {
//                      sidebar.classList.remove('open');
//                  }
//             });
//         });

//         // --- Responsive Sidebar Toggle ---
//         if (menuToggle && sidebar) {
//             menuToggle.addEventListener('click', () => {
//                 sidebar.classList.toggle('open');
//             });

//              // Optional: Close sidebar if clicking outside of it on mobile
//              document.addEventListener('click', (event) => {
//                  if (window.innerWidth <= 768 && sidebar.classList.contains('open')) {
//                      // Check if the click was outside the sidebar and not on the toggle button
//                      if (!sidebar.contains(event.target) && !menuToggle.contains(event.target)) {
//                          sidebar.classList.remove('open');
//                      }
//                  }
//              });
//         }

//         // Ensure the default active section is displayed on load
//         const initialActiveLink = adminPanel.querySelector('.sidebar-nav .nav-link.active');
//         if (initialActiveLink) {
//              const initialTargetId = initialActiveLink.getAttribute('href').substring(1);
//              const initialTargetSection = document.getElementById(initialTargetId);
//              if (initialTargetSection) {
//                   contentSections.forEach(section => {
//                       section.style.display = 'none'; // Hide all first
//                       section.classList.remove('active');
//                   });
//                  initialTargetSection.style.display = 'block'; // Show default
//                  initialTargetSection.classList.add('active');
//             }
//         }
//     } // End if(adminPanel)

// }); // End DOMContentLoaded (ensure only one wrapper if already present)