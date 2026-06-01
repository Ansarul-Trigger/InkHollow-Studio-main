document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const data = {
    name: this.querySelector("input[type=text]").value,
    email: this.querySelector("input[type=email]").value,
    project: this.querySelector("select").value,
    message: this.querySelector("textarea").value,
  };

  console.log(data);
  document.getElementById("success").textContent =
    "Project inquiry logged successfully.";
  this.reset();
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.2 },
);

document.querySelectorAll(".fade").forEach((el) => observer.observe(el));



// mobile menu

const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');
menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');

    if(navLinks.classList.contains('active')){
        menuBtn.innerHTML = '✕';
    }else{
        menuBtn.innerHTML = '☰';
    }
});