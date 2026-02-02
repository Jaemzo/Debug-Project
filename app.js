fs = require("fs");

function importFile(fileName) {
  const data = fs.readFileSync(fileName);
  return JSON.parse(data);
}

const customers = importFile("data.json");
const prices = customers[0];
customers.splice(0, 1);

let processed = 0;
let total = 0;

function printReciept(customer) {
  processed++;
  console.log(customer);

  const reciept = customer.quantity.map((item, index) => {
    return {
      Item: prices.names[index],
      "Selling price": prices.prices[index],
      Quantity: item,
      "Customer Cost": prices.prices[index] * item,
      "Cost to procure": prices.procure[index] * item,
      total: item * prices.prices[index],
    };
  });
  for (let index = 0; index < 4; index++) {
    total += reciept[index].total;
  }
  console.log(`Customer: ${customer.name}`);
  console.log(`Shipping: $${customer.shipping}`);
  console.table(reciept);
  return reciept;
}

function main() {
  customers.forEach((customer) => printReciept(customer));

  console.log(`Orders Processed: ${processed}`);
  console.log(`Orders Profit: ${total}`);
}

main();
