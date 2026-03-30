# Assignment 1 Part B

Simple backend project built with Node.js and Express.js using an MVC-style structure, JavaScript class inheritance, and in-memory data storage.

## Inheritance

- Base class: `Vehicle`
- Child class: `Car`

## Structure

- `models`: class definitions
- `controllers`: request handling logic
- `routes`: endpoint mapping
- `data`: in-memory storage
- `app.js`, `server.js`: server setup

## Features

- Add a car
- Retrieve all cars
- Retrieve one car by id
- Delete a car by id

## API

- `GET /cars`
- `GET /cars/:id`
- `POST /cars`
- `DELETE /cars/:id`

Example body:

```json
{
  "brand": "Hyundai",
  "model": "Avante",
  "doors": 4,
  "fuelType": "gasoline"
}
```

## Validation

- required: `brand`, `model`, `doors`, `fuelType`
- string fields cannot be empty
- `doors` must be a positive integer

## Run

```bash
npm install
node server.js
```

## Note

Data is stored in memory and resets when the server restarts.
