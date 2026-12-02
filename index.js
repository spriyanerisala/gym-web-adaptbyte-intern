const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');

mobileMenu.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

const programsData = [
  {
    title: "Strength & Hypertrophy",
    category: "strength",
    badge: "Strength",
    image: "./images/strength.jpeg",
    description: "Build lean muscle mass and raw power using free weights, barbells, and progressive overload techniques.",
    duration: "60 Mins",
    level: "Intermediate"
  },
  {
    title: "High-Intensity HIIT",
    category: "cardio",
    badge: "Cardio",
    image: "./images/cardio.jpeg",
    description: "Burn maximum calories and boost cardiovascular endurance with fast-paced interval circuits.",
    duration: "45 Mins",
    level: "All Levels"
  },
  {
    title: "Power Yoga & Mobility",
    category: "flexibility",
    badge: "Mobility",
    image: "./images/yoga.jpeg",
    description: "Improve flexibility, core stability, and muscle recovery through guided dynamic flows.",
    duration: "50 Mins",
    level: "Beginner Friendly"
  },
  {
    title: "Functional Cross-Training",
    category: "strength",
    badge: "Strength",
    image: "./images/crossfit.jpeg",
    description: "Combine Olympic lifts, kettlebells, and bodyweight conditioning for total-body athletic performance.",
    duration: "60 Mins",
    level: "Advanced"
  }
];



const trainersData = [
  {
    name: "Vikram Reddy",
    role: "Head Strength Coach",
    experience: "8+ Yrs Exp",
    image: "./images/trainer1.jpeg",
    bio: "Certified strength and conditioning specialist focused on powerlifting, hypertrophy, and injury-free form.",
    instagram: "#",
    linkedin: "#"
  },
  {
    name: "Ananya Sharma",
    role: "HIIT & Cardio Specialist",
    experience: "6+ Yrs Exp",
    image: "./images/trainer2.jpeg",
    bio: "High-energy endurance coach helping members burn fat and boost stamina through functional circuits.",
    instagram: "#",
    linkedin: "#"
  },
  {
    name: "Rohan Verma",
    role: "Cross-Training Coach",
    experience: "7+ Yrs Exp",
    image: "./images/trainer3.jpeg",
    bio: "Former national athlete specializing in kettlebell mechanics, agility drills, and athletic conditioning.",
    instagram: "#",
    linkedin: "#"
  },
  {
    name: "Meera Nair",
    role: "Yoga & Mobility Expert",
    experience: "5+ Yrs Exp",
    image: "./images/trainer4.jpeg",
    bio: "Guides athletes through restorative flows, core stability, and deep joint mobility for faster recovery.",
    instagram: "#",
    linkedin: "#"
  }
];


const programsGrid = document.getElementById('programs-grid');
const filterButtons = document.querySelectorAll('.filter-btn');

function renderPrograms(items) {
  programsGrid.innerHTML = items
    .map(program => `
      <div class="program-card">
        <div class="program-img">
          <img src="${program.image}" alt="${program.title}">
          <span class="program-badge">${program.badge}</span>
        </div>
        <div class="program-info">
          <h3>${program.title}</h3>
          <p>${program.description}</p>
          <div class="program-meta">
            <span>${program.duration}</span>
            <span>${program.level}</span>
          </div>
          <a href="#join" class="program-btn">Join Program</a>
        </div>
      </div>
    `)
    .join('');
}

renderPrograms(programsData);

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');


    const selectedCategory = button.getAttribute('data-filter');
    const filteredPrograms =
      selectedCategory === 'all'
        ? programsData
        : programsData.filter(program => program.category === selectedCategory);

    renderPrograms(filteredPrograms);
  });
});






const trainersGrid = document.getElementById('trainers-grid');

function renderTrainers(trainers) {
  trainersGrid.innerHTML = trainers
    .map(trainer => `
      <div class="trainer-card">
        <div class="trainer-img">
          <img src="${trainer.image}" alt="${trainer.name}">
          <span class="trainer-exp">${trainer.experience}</span>
        </div>
        <div class="trainer-info">
          <h3>${trainer.name}</h3>
          <span class="trainer-role">${trainer.role}</span>
          <p>${trainer.bio}</p>
          <div class="trainer-socials">
            <a href="${trainer.instagram}" aria-label="Instagram">Instagram</a>
            <a href="${trainer.linkedin}" aria-label="Book Session">Book Session</a>
          </div>
        </div>
      </div>
    `)
    .join('');
}

renderTrainers(trainersData);




const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

contactForm.addEventListener('submit', event => {
  event.preventDefault(); 

  const fullName = document.getElementById('full-name').value.trim();
  const selectedProgram = document.getElementById('program-select').value;

  formStatus.innerText = `Thank you, ${fullName}! Your request for "${selectedProgram}" has been received. We will contact you soon.`;

  contactForm.reset();
});




const loginModal = document.getElementById('login-modal');
const openLoginBtn = document.getElementById('openLoginBtn');
const closeLoginBtn = document.getElementById('closeLoginBtn');
const loginForm = document.getElementById('loginForm');
const loginMessage = document.getElementById('loginMessage');
const emailInput = loginForm.querySelector('input[type="email"]');


openLoginBtn.addEventListener('click',()=>{
  loginModal.style.display ='block';
})

closeLoginBtn.addEventListener('click',()=>{
  loginModal.style.display='none';
})


window.addEventListener('click',(e)=>{
  if(e.target === loginModal){
    loginModal.style.display='none';
  }
})

loginForm.addEventListener('submit',(e)=>{
  e.preventDefault();
  const userEmail = emailInput.value;

  localStorage.setItem("gym-user-email : ",userEmail);
  localStorage.setItem("isLoggedIn : ","true");

  loginMessage.textContent = `Successfully logged in as ${userEmail}!`;
  loginMessage.style.display='block';

  setTimeout(()=>{
    loginModal.style.display='none';
    loginMessage.style.display='none';
    loginForm.reset();
  },1500);


});




const whatsappLink = document.getElementById("whatsappLink");
const phoneNumber = "918885023504";
const autoMessage = "Hi, I visited your website and want to book a Free Trial.";

whatsappLink.href = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(autoMessage)}`;
