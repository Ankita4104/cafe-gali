/**
 * =========================================
 * CAFÉ GALI - INTERACTIVE JAVASCRIPT ENGINE
 * Handles: Sticky Navigation, Mobile Menu,
 * Menu Filtering, IntersectionObserver Reveals,
 * Form Validation
 * =========================================
 */

document.addEventListener("DOMContentLoaded", () => {
  
  // --- 1. Sticky Navigation on Scroll ---
  const header = document.getElementById("header");
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };
  
  window.addEventListener("scroll", handleScroll);
  handleScroll(); // Initial check on load
  
  
  // --- 2. Mobile Navbar Drawer Toggle ---
  const menuBtn = document.getElementById("menuBtn");
  const mobileNav = document.getElementById("mobileNav");
  const mobileBackdrop = document.getElementById("mobileBackdrop");
  const mobLinks = document.querySelectorAll(".mob-link");
  
  const toggleMobileNav = () => {
    mobileNav.classList.toggle("open");
    mobileBackdrop.classList.toggle("open");
    
    // Toggle menu-btn icon rotation if any
    const menuIcon = menuBtn.querySelector("svg");
    if (mobileNav.classList.contains("open")) {
      // Set to Close Icon (X) path in SVG
      menuIcon.innerHTML = `
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      `;
    } else {
      // Set back to Hamburger Icon path
      menuIcon.innerHTML = `
        <line x1="4" y1="12" x2="20" y2="12"></line>
        <line x1="4" y1="6" x2="20" y2="6"></line>
        <line x1="4" y1="18" x2="20" y2="18"></line>
      `;
    }
  };
  
  menuBtn.addEventListener("click", toggleMobileNav);
  mobileBackdrop.addEventListener("click", toggleMobileNav);
  
  // Close mobile drawer when a link is clicked
  mobLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (mobileNav.classList.contains("open")) {
        toggleMobileNav();
      }
    });
  });
  
  
  // --- 3. Dynamic Signature Menu Filters ---
  const tabBtns = document.querySelectorAll(".tab-btn");
  const menuCards = document.querySelectorAll(".menu-card");
  
  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      // 1. Set active tab styling
      tabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      const filterValue = btn.getAttribute("data-filter");
      
      // 2. Filter card list
      menuCards.forEach(card => {
        const cardCategory = card.getAttribute("data-category");
        
        // Hide/Show cards with smooth transform fading
        if (filterValue === "all" || cardCategory === filterValue) {
          card.style.display = "flex";
          // Subtle trigger of entry transition
          setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "scale(1)";
          }, 50);
        } else {
          card.style.opacity = "0";
          card.style.transform = "scale(0.95)";
          // Set to display none after transition completes to preserve grid structure
          setTimeout(() => {
            card.style.display = "none";
          }, 300);
        }
      });
    });
  });
  
  
  // --- 4. High-Performance Intersection Observer for Scroll Reveals ---
  const revealElements = document.querySelectorAll(".reveal");
  
  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        // Stop observing once revealed to enhance page performance
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1, // Element is 10% visible
    rootMargin: "0px 0px -50px 0px" // Trigger slightly before it hits fully
  });
  
  revealElements.forEach(element => {
    revealOnScroll.observe(element);
  });
  
  
  // --- 5. Custom Table Reservation Form Interceptor ---
  const reservationForm = document.getElementById("reservationForm");
  const statusMsg = document.getElementById("statusMsg");
  
  if (reservationForm) {
    reservationForm.addEventListener("submit", (e) => {
      e.preventDefault(); // Stop standard redirect to keep iframe context stable
      
      // Get Values for dynamic validation feedback
      const name = document.getElementById("resName").value.trim();
      const email = document.getElementById("resEmail").value.trim();
      const phone = document.getElementById("resPhone").value.trim();
      const guests = document.getElementById("resGuests").value;
      const date = document.getElementById("resDate").value;
      
      // Perform simple verification metrics
      if (!name || !email || !phone || !guests || !date) {
        statusMsg.innerText = "Please fill in all required fields so we can prepare your table.";
        statusMsg.className = "status-msg error";
        statusMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return;
      }
      
      // Show loading/waiting indicator inside button
      const submitBtn = reservationForm.querySelector("button[type='submit']");
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.innerHTML = `<span>Reserving Cup...</span>`;
      submitBtn.disabled = true;
      
      // Simulate real server side processing time (1.2 seconds)
      /*setTimeout(() => {
        // Success State Action
        statusMsg.innerText = `Namaste, ${name}! Your table for ${guests} guests is reserved for ${date}. A cozy nook awaits you.`;
        statusMsg.className = "status-msg success";
        submitBtn.innerHTML = originalBtnText;
        submitBtn.disabled = false;
        
        // Reset form controls
        reservationForm.reset();
        
        // Scroll elegantly to the notification
        statusMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        // Smoothly fade the message out after 8 seconds
        setTimeout(() => {
          statusMsg.style.transition = "opacity 0.6s ease";
          statusMsg.style.opacity = "0";
          setTimeout(() => {
            statusMsg.className = "status-msg";
            statusMsg.style.opacity = "1";
          }, 600);
        }, 8000);
        
      }, 1200);*/

      emailjs.send("service_8rxff34", "template_yccqpzq", {
  to_name: name,
  to_email: email,
  guests: guests,
  date_time: date
})
.then(() => {
  statusMsg.innerText = `Namaste, ${name}! Your table for ${guests} guests is reserved. A confirmation email has been sent to ${email} 🍵`;
  statusMsg.className = "status-msg success";
  submitBtn.innerHTML = originalBtnText;
  submitBtn.disabled = false;
  reservationForm.reset();
  statusMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  setTimeout(() => {
    statusMsg.style.transition = "opacity 0.6s ease";
    statusMsg.style.opacity = "0";
    setTimeout(() => {
      statusMsg.className = "status-msg";
      statusMsg.style.opacity = "1";
    }, 600);
  }, 8000);
})
.catch(() => {
  statusMsg.innerText = "Something went wrong. Please call us directly at +91 98765 43210.";
  statusMsg.className = "status-msg error";
  submitBtn.innerHTML = originalBtnText;
  submitBtn.disabled = false;
  statusMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
    });
  }
  
  
  // --- 6. Active Navigation Page Link Highlighting on Scroll ---
  const sections = document.querySelectorAll("section[id], header[id]");
  const navLinks = document.querySelectorAll(".nav-link, .mob-link");
  
  const highlightNavLink = () => {
    let scrollPosition = window.scrollY + 120; // offset of header
    
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");
      
      if (scrollPosition >= top && scrollPosition < top + height) {
        navLinks.forEach(link => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  };
  
  window.addEventListener("scroll", highlightNavLink);
  
});
