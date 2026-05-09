// Завдання 1

const calculator = {
    num1: 0,
    num2: 0,

    read() {
        this.num1 = Number(prompt("Введіть перше число"));
        this.num2 = Number(prompt("Введіть друге число"));
    },

    sum() {
        return this.num1 + this.num2;
    },

    mul() {
        return this.num1 * this.num2;
    }
};

calculator.read();

console.log("Сума:", calculator.sum());
console.log("Добуток:", calculator.mul());

// Завдання 2

const time = {
    hours: 20,
    minutes: 30,
    seconds: 45,

    showTime() {
        let h = String(this.hours).padStart(2, "0");
        let m = String(this.minutes).padStart(2, "0");
        let s = String(this.seconds).padStart(2, "0");

        console.log(`${h}:${m}:${s}`);
    },

    addSeconds(sec) {
        this.seconds += sec;

        while (this.seconds >= 60) {
            this.seconds -= 60;
            this.minutes++;
        }

        while (this.minutes >= 60) {
            this.minutes -= 60;
            this.hours++;
        }

        while (this.hours >= 24) {
            this.hours -= 24;
        }
    },

    addMinutes(min) {
        this.minutes += min;

        while (this.minutes >= 60) {
            this.minutes -= 60;
            this.hours++;
        }

        while (this.hours >= 24) {
            this.hours -= 24;
        }
    },

    addHours(hour) {
        this.hours += hour;

        while (this.hours >= 24) {
            this.hours -= 24;
        }
    }
};

console.log("Початковий час:");
time.showTime();

time.addSeconds(30);

console.log("Після додавання 30 секунд:");
time.showTime();

time.addMinutes(40);

console.log("Після додавання 40 хвилин:");
time.showTime();

time.addHours(5);

console.log("Після додавання 5 годин:");
time.showTime();

// Завдання 3

const Automobile = {
    color: "Чорний",
    model: "BMW M5",
    year: 2022,
    manufact: "BMW",

    autoInfo() {
        console.log("Модель:", this.model);
        console.log("Рік випуску:", this.year);
        console.log("Колір:", this.color);
        console.log("Виробник:", this.manufact);
    }
};

Automobile.name = "Олексій";
Automobile.experience = 3;

Automobile.driverInfo = function () {
    console.log("Ім'я власника:", this.name);
    console.log("Водійський стаж:", this.experience, "роки");
};

Automobile.checkYear = function () {
    let userYear = Number(prompt("Введіть рік випуску автомобіля"));

    if (userYear === this.year) {
        alert("Підходить");
    } else {
        alert("Жаль");
    }
};

Automobile.changeColor = function () {
    let newColor = prompt("Введіть новий колір автомобіля");
    this.color = newColor;
};

console.log("Інформація про автомобіль:");
Automobile.autoInfo();

console.log("Інформація про водія:");
Automobile.driverInfo();

Automobile.checkYear();

Automobile.changeColor();

console.log("Оновлений об'єкт Automobile:");
console.log(Automobile);