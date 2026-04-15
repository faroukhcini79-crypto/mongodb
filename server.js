// service.js

const mongoose = require("mongoose");
require("dotenv").config();

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});
console.log("Connected to MongoDB");

// Schema و Model
const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String]
});
const Person = mongoose.model("Person", personSchema);

// Create & Save Single Record
const person = new Person({
  name: "Mohamed",
  age: 25,
  favoriteFoods: ["pizza", "couscous"]
});

person.save(function(err, data){
  if(err) console.log(err);
  else {
    console.log("Person saved:", data);

    const personId = data._id; // ناخو _id للخطوات الجاية

    // Push hamburger to favoriteFoods
    Person.findById(personId, function(err, person){
      if(err) console.log(err);
      else {
        person.favoriteFoods.push("hamburger");
        person.save(function(err, updatedPerson){
          if(err) console.log(err);
          else console.log("Updated favoriteFoods:", updatedPerson);
        });
      }
    });

    // Delete by ID
    Person.findByIdAndRemove(personId, function(err, data){
      if(err) console.log(err);
      else console.log("Deleted:", data);
    });
  }
});

// Create Many Records
const arrayOfPeople = [
  { name: "Ali", age: 20, favoriteFoods: ["burger"] },
  { name: "Sara", age: 22, favoriteFoods: ["pizza"] },
  { name: "Mary", age: 30, favoriteFoods: ["burritos"] }
];

Person.create(arrayOfPeople, function(err, data){
  if(err) console.log(err);
  else console.log("People created:", data);

  // Update Age by Name
  Person.findOneAndUpdate({name: "Ali"}, {age: 20}, {new: true}, function(err, data){
    if(err) console.log(err);
    else console.log("Updated age:", data);
  });

  // Delete all Marys
  Person.deleteMany({name: "Mary"}, function(err, result){
    if(err) console.log(err);
    else console.log("Deleted all Marys:", result);
  });

  // Chain Search Query
  Person.find({favoriteFoods: "burritos"})
    .sort("name")
    .limit(2)
    .select("-age")
    .exec(function(err, data){
      if(err) console.log(err);
      else console.log("Chain search results:", data);
    });
});

// Find by Name
Person.find({name: "Ali"}, function(err, data){
  if(err) console.log(err);
  else console.log("Find by name:", data);
});

// Find One by Favorite Food
Person.findOne({favoriteFoods: "pizza"}, function(err, data){
  if(err) console.log(err);
  else console.log("Find one by favorite food:", data);
});

// Find by ID (استعمل _id من person)
Person.findById(person._id, function(err, data){
  if(err) console.log(err);
  else console.log("Find by ID:", data);
});