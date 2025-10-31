const participant = {
  name: "Alice",
  displayInfo: function() {
    console.log(`Hello, my name is ${this.name}`);
  },
  displayInfoArrow: () => console.log(`Hello, my name is ${this.name}`)
};
participant.displayInfoArrow(); // Output: Hello, my name is Alice