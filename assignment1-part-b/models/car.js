const Vehicle = require("./vehicles");

class Car extends Vehicle{
    constructor(id, brand, model, doors, fuelType){
        super(id, brand, model);
        this.doors = doors;
        this.fuelType = fuelType;
    }
}

module.exports = Car;