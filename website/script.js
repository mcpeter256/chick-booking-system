const locations = [
    {
      name: 'KALAGI',
      address: 'AT KALAGI ROUND ABOUT',
      phone: '+256750544161',
      email: 'nabwiremilly@gmail.com'
    },
    {
      name: 'NANSANA',
      address: 'NABWERU ROAD',
      phone: '+256774913679',
      email: 'nabwiremilly@gmail.com'
    },
    {
      name: 'MATTUGA',
      address: 'KU MABANDA',
      phone: '+256784333595',
      email: 'nabwiremilly@gmail.com'
    }
  ];
  
  const branchesElement = document.getElementById('branches');
  
  locations.forEach((location) => {
    const branchElement = document.createElement('div');
    branchElement.classList.add('branch');
  
    const h3Element = document.createElement('h3');
    h3Element.textContent = location.name;
    h3Element.style.color='blue';
    branchElement.appendChild(h3Element);
  
    const addressElement = document.createElement('p');
    addressElement.textContent = location.address;
    branchElement.appendChild(addressElement);
  
    const phoneElement = document.createElement('p');
    phoneElement.textContent = `Phone: ${location.phone}`;
    branchElement.appendChild(phoneElement);
  
    const emailElement = document.createElement('p');
    const emailLinkElement = document.createElement('a');
    emailLinkElement.href = `mailto:${location.email}`;
    emailLinkElement.textContent = location.email;
    emailElement.appendChild(emailLinkElement);
    branchElement.appendChild(emailElement);
  
    branchesElement.appendChild(branchElement);
  });
  
  
  const backToTopButton = document.querySelector('.back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 200) { // adjust this value based on your needs
      backToTopButton.style.display = 'block';
    } else {
      backToTopButton.style.display = 'none';
    }
  });
  
  backToTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  
  const backgroundContainer = document.getElementById('background-container');

// Set the background image
backgroundContainer.style.backgroundImage = 'url(https://picsum.photos/2000/1000)';

// Add event listener to resize the background image when the window is resized
window.addEventListener('resize', () => {
  backgroundContainer.style.height = `${window.innerHeight}px`;
  backgroundContainer.style.width = `${window.innerWidth}px`;
});

// Initialize the background image size
backgroundContainer.style.height = `${window.innerHeight}px`;
backgroundContainer.style.width = `${window.innerWidth}px`;


const carouselslide = document.querySelector('.carousel-slider');
const carouselimage = document.querySelectorAll('.carousel-slider img');


//counter
let counter = 1;
const size = carouselImage[0].clientwidth;

carouselslide.syle.transform = 'translatex(' + (-size * counter) + 'px)';

//Button Listeners



document.getElementById('quantity').addEventListener('input', calcTotal);
document.getElementById('price').addEventListener('input', calcTotal);

function calcTotal() {
  const qty = parseInt(document.getElementById('quantity').value) || 0;
  const price = parseInt(document.getElementById('price').value) || 0;
  document.getElementById('total').textContent = qty * price;
}

document.getElementById('booking-form').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Booking submitted! We’ll confirm soon.');
  // Add backend logic to save booking
});




document.getElementById('image-btn').addEventListener('click', async () => {
  document.getElementById('loading').style.display = 'block';

  try {
    // Simulate loading ( fetching chick data       )
    await new Promise(resolve => 0.3(resolve, 2000));
    alert('Loaded!');
  } catch (e) {
    alert('Error: ' + e.message);
  } finally {
    document.getElementById('loading').style.display = 'none';
  }
});


document.getElementById('book-btn').addEventListener('click', () => {
  window.location.href = 'booking-form.html'; // Link to your form page
});



