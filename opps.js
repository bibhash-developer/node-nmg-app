class Vehicle {
  startEngine() {
    console.log("Engine started!");
  }
}

class Car extends Vehicle {
  startEngine() {
    throw new Error("startEngine() is final and cannot be overridden.");
  }
}

const myCar = new Car();
myCar.startEngine();  // Throws an error
