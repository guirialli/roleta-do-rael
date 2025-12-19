const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const spinBtn = document.getElementById('spin');
const itemInput = document.getElementById('item-text');

let items = []; 
let currentRotation = 0;

function drawWheel() {
    const sectors = items.length;
    const arc = (2 * Math.PI) / sectors;
    const radius = canvas.width / 2;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    items.forEach((item, i) => {
        const angle = currentRotation + i * arc;
        
        // Cores alternadas: Roxo e Preto
        ctx.fillStyle = i % 2 === 0 ? "#6a0dad" : "#1a1a1a";
        
        ctx.beginPath();
        ctx.moveTo(radius, radius);
        ctx.arc(radius, radius, radius, angle, angle + arc);
        ctx.lineTo(radius, radius);
        ctx.fill();
        ctx.stroke();

        // Texto
        ctx.save();
        ctx.translate(radius, radius);
        ctx.rotate(angle + arc / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = "#fff";
        ctx.font = "bold 16px Arial";
        ctx.fillText(item, radius - 20, 10);
        ctx.restore();
    });
}

function addItem() {
    if (itemInput.value) {
        items.push(itemInput.value);
        itemInput.value = "";
        updateUI();
    }
}

function updateUI() {
    const list = document.getElementById('item-list');
    list.innerHTML = "";
    items.forEach((item, index) => {
        list.innerHTML += `<li>${item} <button onclick="removeItem(${index})">X</button></li>`;
    });
    drawWheel();
}

function removeItem(index) {
    items.splice(index, 1);
    updateUI();
}

// Lógica de Girar
spinBtn.addEventListener('click', () => {
    const spinAdd = Math.random() * 10 + 20; // Força do giro
    let speed = spinAdd;

    function animate() {
        if (speed < 0.1) return;
        speed *= 0.98; // Desaceleração
        currentRotation += speed * 0.1;
        drawWheel();
        requestAnimationFrame(animate);
    }
    animate();
});

// Import/Export JSON
function exportToJson() {
    const dataStr = JSON.stringify(items);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', 'roleta_itens.json');
    linkElement.click();
}

function importFromJson(event) {
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.onload = (e) => {
        items = JSON.parse(e.target.result);
        updateUI();
    };
    reader.readAsText(file);
}

// Inicialização
updateUI();