const cars = [];
let nextId = 1; // primary key generator

module.exports = {
    cars,
    // In-memory id generator for newly created cars.
    getNextId: () => nextId++,
};
