let currentUser = null;
let myGigs = [];
let allGigs = [
    { id: 1, title: "I will design a professional logo", price: 1499, category: "Graphics", img: "https://picsum.photos/id/1015/400/250", desc: "Modern minimalist logo design" },
    { id: 2, title: "I will write SEO friendly blog posts", price: 899, category: "Writing", img: "https://picsum.photos/id/201/400/250", desc: "High quality content" },
    { id: 3, title: "I will develop a responsive website", price: 4999, category: "Programming", img: "https://picsum.photos/id/251/400/250", desc: "Full stack web development" },
    { id: 4, title: "I will do video editing", price: 1299, category: "Video", img: "https://picsum.photos/id/133/400/250", desc: "Professional editing" }
];

function showSection(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
    document.getElementById(section + '-section').classList.remove('hidden');
    if (section === 'explore') renderGigs(allGigs, 'explore-gigs');
    if (section === 'home') renderGigs(allGigs, 'trending-gigs');
}

function renderGigs(gigs, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = gigs.map(gig => `
        <div onclick="viewGig(${gig.id})" class="gig-card bg-white rounded-3xl overflow-hidden shadow cursor-pointer">
            <img src="${gig.img}" class="w-full h-48 object-cover">
            <div class="p-5">
                <p class="font-semibold text-lg line-clamp-2">${gig.title}</p>
                <p class="text-green-600 font-bold mt-3">₹${gig.price}</p>
                <p class="text-sm text-gray-500">${gig.category}</p>
            </div>
        </div>
    `).join('');
}

function renderCategories() {
    const cats = ["Graphics", "Writing", "Programming", "Video", "Marketing"];
    const container = document.getElementById('categories');
    container.innerHTML = cats.map(cat => `
        <div onclick="filterByCategory('${cat}')" class="bg-white p-6 rounded-3xl text-center cursor-pointer hover:bg-green-50">
            <p class="font-medium">${cat}</p>
        </div>
    `).join('');
}

function filterByCategory(cat) {
    const filtered = allGigs.filter(g => g.category === cat);
    renderGigs(filtered, 'trending-gigs');
    showSection('home');
}

function viewGig(id) {
    const gig = allGigs.find(g => g.id === id);
    if (!gig) return;
    
    document.getElementById('modal-image').src = gig.img;
    document.getElementById('modal-title').textContent = gig.title;
    document.getElementById('modal-price').textContent = `Starting at ₹${gig.price}`;
    document.getElementById('modal-desc').textContent = gig.desc;
    document.getElementById('gig-modal').classList.remove('hidden');
    document.getElementById('gig-modal').classList.add('flex');
}

function placeOrder() {
    closeGigModal();
    alert("🎉 Order placed successfully! The seller has been notified.");
}

function closeGigModal() {
    const modal = document.getElementById('gig-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function showCreateGig() {
    if (!currentUser) {
        alert("Please log in first");
        showLoginModal();
        return;
    }
    document.getElementById('create-gig-modal').classList.remove('hidden');
    document.getElementById('create-gig-modal').classList.add('flex');
}

function createGig() {
    const title = document.getElementById('gig-title').value;
    const price = document.getElementById('gig-price').value;
    const desc = document.getElementById('gig-desc').value;
    
    if (title && price) {
        const newGig = {
            id: Date.now(),
            title: title,
            price: parseInt(price),
            category: "Custom",
            img: "https://picsum.photos/id/" + Math.floor(Math.random() * 100) + "/400/250",
            desc: desc
        };
        allGigs.unshift(newGig);
        myGigs.unshift(newGig);
        
        alert("✅ Gig created successfully!");
        document.getElementById('create-gig-modal').classList.add('hidden');
        document.getElementById('create-gig-modal').classList.remove('flex');
        showMyGigs();
    }
}

function showMyGigs() {
    if (!currentUser) {
        alert("Please log in to view your gigs");
        return;
    }
    showSection('my-gigs');
    const container = document.getElementById('my-gigs-list');
    container.innerHTML = myGigs.length ? myGigs.map(gig => `
        <div class="bg-white rounded-3xl p-6 shadow">
            <img src="${gig.img}" class="w-full h-40 object-cover rounded-2xl">
            <h3 class="font-semibold mt-4">${gig.title}</h3>
            <p class="text-green-600 font-bold">₹${gig.price}</p>
        </div>
    `).join('') : `<p class="text-gray-500">You haven't created any gigs yet.</p>`;
}

function searchGigs() {
    const query = document.getElementById('search-input').value.toLowerCase();
    const filtered = allGigs.filter(g => g.title.toLowerCase().includes(query));
    renderGigs(filtered, 'explore-gigs');
    showSection('explore');
}

function showLoginModal() {
    document.getElementById('login-modal').classList.remove('hidden');
    document.getElementById('login-modal').classList.add('flex');
}

function closeLoginModal() {
    const modal = document.getElementById('login-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function login() {
    currentUser = "FreelancerPro";
    document.getElementById('login-btn').innerHTML = `👋 ${currentUser}`;
    closeLoginModal();
    alert("✅ Logged in successfully!");
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    showSection('home');
    renderCategories();
    renderGigs(allGigs, 'trending-gigs');
});