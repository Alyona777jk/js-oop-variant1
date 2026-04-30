// 1. Базовий клас
class Vehicle {
    #mileage; // Приватне поле

    constructor(brand, model, year, mileage, fuelLevel) {
        this.brand = brand;
        this.model = model;
        this.year = year;
        this.#mileage = mileage;
        this.fuelLevel = fuelLevel;
    }

    get mileage() { return this.#mileage; }

    drive(distance) {
        this.#mileage += distance;
        this.fuelLevel -= (distance * 0.1); // Спрощена логіка палива
        if (this.fuelLevel < 0) this.fuelLevel = 0;
    }

    getMaintenance() {
        return this.#mileage * 0.5; // Базова вартість обслуговування
    }
}

// 2. Наслідування: Легкове авто
class Car extends Vehicle {
    constructor(brand, model, year, mileage, fuelLevel, doors, transmission) {
        super(brand, model, year, mileage, fuelLevel);
        this.doors = doors;
        this.transmission = transmission;
    }
}

// 3. Наслідування: Вантажівка
class Truck extends Vehicle {
    constructor(brand, model, year, mileage, fuelLevel, loadCapacity) {
        super(brand, model, year, mileage, fuelLevel);
        this.loadCapacity = loadCapacity;
        this.isLoaded = false;
    }
    
    getMaintenance() {
        return super.getMaintenance() * 1.5; // Дорожче обслуговування (Поліморфізм)
    }
}

// 4. Наслідування: Мотоцикл
class Motorcycle extends Vehicle {
    constructor(brand, model, year, mileage, fuelLevel, type) {
        super(brand, model, year, mileage, fuelLevel);
        this.type = type;
    }
}

// 5. Клас Fleet для управління
class Fleet {
    constructor() {
        this.vehicles = [];
    }

    addVehicle(vehicle) {
        this.vehicles.push(vehicle);
    }

    removeVehicle(index) {
        this.vehicles.splice(index, 1);
    }

    static calculateAvgMileage(vehicles) {
        if (vehicles.length === 0) return 0;
        const total = vehicles.reduce((sum, v) => sum + v.mileage, 0);
        return (total / vehicles.length).toFixed(2);
    }
}

// UI LOGIC
const myFleet = new Fleet();
const form = document.getElementById('vehicle-form');
const extraFields = document.getElementById('extra-fields');

// Зміна полів при виборі типу
document.getElementById('type').addEventListener('change', (e) => {
    const type = e.target.value;
    if (type === 'car') {
        extraFields.innerHTML = `
            <input type="number" id="doors" placeholder="К-сть дверей" required>
            <select id="trans"><option value="Автомат">Автомат</option><option value="Механіка">Механіка</option></select>`;
    } else if (type === 'truck') {
        extraFields.innerHTML = `<input type="number" id="capacity" placeholder="Вантажопідйомність (т)" required>`;
    } else {
        extraFields.innerHTML = `<input type="text" id="motoType" placeholder="Тип (Спорт/Круїзер)" required>`;
    }
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const type = document.getElementById('type').value;
    const common = [
        document.getElementById('brand').value,
        document.getElementById('model').value,
        parseInt(document.getElementById('year').value),
        parseInt(document.getElementById('mileage').value),
        100 // Початковий рівень палива
    ];

    let newVehicle;
    if (type === 'car') {
        newVehicle = new Car(...common, document.getElementById('doors').value, document.getElementById('trans').value);
    } else if (type === 'truck') {
        newVehicle = new Truck(...common, document.getElementById('capacity').value);
    } else {
        newVehicle = new Motorcycle(...common, document.getElementById('motoType').value);
    }

    myFleet.addVehicle(newVehicle);
    updateUI();
    form.reset();
});

function updateUI() {
    const list = document.getElementById('fleet-list');
    list.innerHTML = '';
    
    myFleet.vehicles.forEach((v, index) => {
        const card = document.createElement('div');
        card.className = `card ${v.constructor.name.toLowerCase()}`;
        card.innerHTML = `
            <h4>${v.brand} ${v.model} (${v.year})</h4>
            <p>Тип: ${v.constructor.name}</p>
            <p>Пробіг: ${v.mileage} км</p>
            <p>Обслуговування: ${v.getMaintenance()} грн</p>
            <button onclick="deleteVehicle(${index})" style="background:red">Видалити</button>
        `;
        list.appendChild(card);
    });

    document.getElementById('total-count').innerText = myFleet.vehicles.length;
    document.getElementById('avg-mileage').innerText = Fleet.calculateAvgMileage(myFleet.vehicles);
}

window.deleteVehicle = (index) => {
    myFleet.removeVehicle(index);
    updateUI();
};