const users = [
    { name: "Rauf", id: 1, email: "rauf@gmail.com" },
    { name: "Ahmed", id: 2, email: "ahmed@gmail.com" },
    { name: "Sara", id: 3, email: "sara@gmail.com" },
     { name: "Kinza", id: 4, email: "kinza@gmail.com" },
     { name: "Zahid", id: 5, email: "zahid@gmail.com" },
     { name: "ALi", id: 6, email: "ali@gmail.com" },
];

const userListContainer = document.getElementById('user-list');
const modal = document.getElementById('detail-modal');
const userInfo = document.getElementById('user-info');

function profileScreen() {
    userListContainer.innerHTML = users.map((user) => `
        <div class="user-card" onclick="profileDetailScreen(${user.id})">
            <h3>${user.name}</h3>
            <p>Click to view details</p>
        </div>
    `).join('');
}

function profileDetailScreen(id) {
    const user = users.find(u => u.id === id);
    const { name, ...rest } = user; 

    userInfo.innerHTML = `
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>ID:</strong> ${rest.id}</p>
        <p><strong>Email:</strong> ${rest.email}</p>
    `;
    
    modal.style.display = "flex";
}

function closeModal() {
    modal.style.display = "none";
}

profileScreen()