const carData = require("../data/carData");
const Car = require("../models/car");

const getCar = (req, res) =>{
    const id = Number(req.params.id);
    const car = carData.cars.find(c => c.id === id);

    if(!car){
        return res.status(404).json({message : 'Car not found. car id : ' + id});
    }
    res.json(car);
};

const getCars = (req, res) =>{
    res.json(carData.cars);
};

const createCar = (req, res) =>{
    const { brand, model, doors, fuelType } = req.body;

    if (
        brand === undefined ||
        model === undefined ||
        doors === undefined ||
        fuelType === undefined
    ) {
        return res.status(400).json({
            message: "brand, model, doors, fuelType are required.",
        });
    }

    if (
        typeof brand !== "string" ||
        typeof model !== "string" ||
        typeof fuelType !== "string"
    ) {
        return res.status(400).json({
            message: "brand, model, fuelType must be strings.",
        });
    }

    if (
        brand.trim() === "" ||
        model.trim() === "" ||
        fuelType.trim() === ""
    ) {
        return res.status(400).json({
            message: "brand, model, fuelType cannot be empty.",
        });
    }

    if (!Number.isInteger(doors) || doors <= 0) {
        return res.status(400).json({
            message: "doors must be a positive integer.",
        });
    }

    // Generate the id here so clients do not control the primary key.
    const id = carData.getNextId();
    let car = new Car(id, brand, model, doors, fuelType);
    carData.cars.push(car);

    res.status(201).json({
        message: `Car(id: ${id}) has been added.`,
        car,
    });
};

const deleteCar = (req, res) =>{
    const id = Number(req.params.id);
    // splice needs an index, so locate the matching car first.
    const index = carData.cars.findIndex((c) => c.id === id);

    if (index === -1) {
        return res.status(404).json({message : 'Car not found. car id : ' + id});
    }

    const deletedCar = carData.cars.splice(index, 1)[0];

    res.status(200).json({
        message: `Car(id: ${id}) has been deleted.`,
        car: deletedCar,
    });
};

module.exports = {
    getCar,
    getCars,
    createCar,
    deleteCar,
};
