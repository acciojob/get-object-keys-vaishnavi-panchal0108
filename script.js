const student = {
    name: "John"
};

function getKeys(obj) {
    return Object.keys(obj);
}

// Test 1: Multiple keys
const student1 = {
    name: "John",
    age: 22,
    city: "Pune"
};

console.log(getKeys(student1));

// Test 2: Single key
console.log(getKeys(student));