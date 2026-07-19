// MODAL SYSTEM MANAGER

// Elements select karein
const orderModal = document.getElementById('orderModal');
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');

const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const orderButtons = document.querySelectorAll('.order');

const quantityInput = document.getElementById('custQty');
const modalTotalPrice = document.getElementById('modalTotalPrice');
const modalCoffeeName = document.getElementById('modalCoffeeName');

let currentCoffeePrice = 0;

// Universal function modal open karne ke liye
function openModal(modalElement) {
    modalElement.classList.add('active');
}

// Universal function modal close karne ke liye
function closeModal(modalElement) {
    modalElement.classList.remove('active');
    const form = modalElement.querySelector('form');
    if (form) form.reset();
}

// --- ORDER / CHECKOUT LOGIC ---
orderButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const card = e.target.closest('[data-name]');
        const coffeeName = card.getAttribute('data-name');
        currentCoffeePrice = parseFloat(card.getAttribute('data-price'));

        modalCoffeeName.innerText = coffeeName;
        quantityInput.value = 1;
        updateTotal();
        openModal(orderModal);
    });
});

const updateTotal = () => {
    const qty = parseInt(quantityInput.value) || 1;
    modalTotalPrice.innerText = `$${(currentCoffeePrice * qty).toFixed(2)}`;
};
quantityInput.addEventListener('input', updateTotal);

// --- NAVBAR BUTTONS CLICK LOGIC ---
loginBtn.addEventListener('click', () => openModal(loginModal));
signupBtn.addEventListener('click', () => openModal(signupModal));

// --- CLOSE TRIGGERS (Close buttons aur Outside Click) ---
document.querySelectorAll('.close-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const activeModal = e.target.closest('.modal-overlay');
        closeModal(activeModal);
    });
});

window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        closeModal(e.target);
    }
});

// --- FORM SUBMISSIONS ACTIONS ---
document.getElementById('checkoutForm').addEventListener('submit', () => {
    const name = document.getElementById('custName').value;
    alert(`🎉 Thank you, ${name}! Your order has been placed successfully.`);
    closeModal(orderModal);
});

document.getElementById('loginForm').addEventListener('submit', () => {
    const email = document.getElementById('loginEmail').value;
    alert(`👋 Welcome back! Logged in successfully as: ${email}`);
    closeModal(loginModal);
});

document.getElementById('signupForm').addEventListener('submit', () => {
    const name = document.getElementById('signupName').value;
    alert(`🚀 Account created successfully! Welcome to the family, ${name}.`);
    closeModal(signupModal);
});

function enableModes(){
    document.body.classList.toggle("dark-mode");
}
