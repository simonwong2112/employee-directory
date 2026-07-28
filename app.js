import express from "express";
import employees from "#db/employees";

const app = express();

app.get("/", (request, response) => {
  console.log("Hello employees!");
  response.send("Hello employees!");
});

app.get("/employees", (request, response) => {
  response.send(employees);
});

app.get("/employees/random", (request, response) => {
  //Makes array of all employee IDs
  const employeeIds = employees.map((employee) => employee.id);
  //Gets a random index within range the array of IDs
  const randomIndex = Math.floor(Math.random() * employeeIds.length);
  //Selects the ID at that index
  const randomID = employeeIds[randomIndex];

  const foundEmployee = employees.filter(
    (employee) => employee.id === Number(randomID),
  );
  if (foundEmployee.length > 0) {
    response.send(foundEmployee[0]);
  } else {
    response.status(404).send("There are no employees with that id.");
  }
  //   console.log(employeeIds);
});

app.get("/employees/:id", (request, response) => {
  const id = request.params.id;
  const foundEmployee = employees.filter(
    (employee) => employee.id === Number(id),
  );

  //This is assuming everything is in order.
  //   const foundIden = employees.filter(
  //     (name, iden) => Number(iden) + 1 === Number(id), //adding one here to make the index match with the id number.
  //   );
  //console.log(foundIndex, index);

  if (foundEmployee.length > 0) {
    response.send(foundEmployee[0]);
  } else {
    response.status(404).send("There are no employees with that id.");
  }
});

export default app;
