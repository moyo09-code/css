
// x = 0
// while(x < 10){
//     console.log('i want to sleep' + x)
//     x++
// }


// function greet(name) {
//     console.log("Hello, " + name + "!");
// }
// greet("Alice"); 


// function add(a, b) {
//     return a + b;
// }
// let result = add(5, 3);
// console.log(result);


// function phone(name) {
//     console.log("what is the model of your "  + name + "?")
// }
// phone("samsung")



// const shower = function (a, lol) {
//    return (`${lol} is ${a} sleepy`);
// };

// console.log(shower("feeling", "moyo"));



// const shower =  (a, lol)=>{
//    return (`${lol} is ${a} sleepy`);
// };

// console.log(shower("very", "moyo"));


// function salaryCalculator(currentSalary, position) {
//     if(position =='executive'){
//         if(currentSalary >200000){
//             console.log(`your current salary is ${currentSalary} and your increament to be implemented is ${currentSalary+ 50000}`)
//         }
//         else{
//              console.log(`your current salary is ${currentSalary} and your increament to be implemented is ${currentSalary+ 25000}`)
//         }
//     }
//     else{
//         if(currentSalary > 200000){
//              console.log(`your current salary is ${currentSalary} and your increament to be implemented is ${currentSalary+ 10000}`)
//         }
//         else{
//              console.log(`your current salary is ${currentSalary} and your increament to be implemented is ${currentSalary+ 5000}`)
//         }
//     }
// }
// salaryCalculator( 20000 ,'executive')



// let ages =['13','15','16',20,22];
//  console.log(ages);

// let age =['13','15','16',20,22];
// let names = new Array('bola','ayo','simi');
// console.log(age[0]);
// console.log(names[1])


// let ages =['13','15','16',20,22];
// ages.push('21')
//  console.log(ages);


// let lastages = ages.pop();
// console.log(lastages);
// console.log(ages);




// let colors = ['Red', 'Blue', 'Green'];
// let firstColor = colors.shift();
// console.log(firstColor); 
// console.log(colors); 



// colors.unshift('Yellow');
// console.log(colors); // ['Yellow', 'Blue', 'Green']


// let numbers = [10, 20, 30, 40, 50];
// let sliced = numbers.slice(1, 4);
// console.log(sliced);

// numbers.splice(2, 1, 25, 35);
// console.log(numbers);


// let students = ['Alice', 'Bob', 'Charlie'];
// students.forEach((student, index) => {
//   console.log(`Student ${index + 1}: ${student}`);
// });

// let age = [12,13,15,17,19,22,20,23,20]
// let newAge = []

// age.forEach((age,index)=>{
//     let b = age+10
//     newAge.push(b)
// })
//   console.log(newAge)




// let number = ['83','12','10'];
// let squared = number.map(num => num*num);
// console.log(squared);


// let number = ['boy','boy','girl'];
// let squared = number.map(num => num*num);
// console.log(squared);

// let numbers = [10, 20, 30, 40, 50];
// let filtered = numbers.filter(num => num > 25);
// console.log(filtered);

// let users = [
//   { id: 1, name: 'Alice' },
//   { id: 2, name: 'Bob' },
//   { id: 3, name: 'Ola' },
//   { id: 4, name: 'Avery' },
//   { id: 5, name: 'Ella' },
//   { id: 6, name: 'Trinity' }
// ];
// let user = users.find(function(user) {return user.id ===5});
// console.log(user);

// let user = [
//   { id: 1, name: 'Alice' },
//   { id: 2, name: 'Bob' }
// ];
// let ayo = user.find(ayo => ayo.id === 2);
// console.log(user);

// let number = [1, 2, 3, 4];
// let sum = number.reduce((acc, num) => acc + num, 0);
// console.log(sum); 


// let number = [12, 42, 30, 43];
// let sum = number.reduce((acc, num) => acc + num, 10);
// console.log(sum); 


// let numbers = [111, 22, 345, 42];
// let sums = numbers.reduce((acc, num) => acc + num, 0);
// console.log(sums); 



//  let number = [1, 2, 3, 4];
// let count = 0
// let see = number.length

//   for (let i = 0; i < see; i++){
//     count = count + number [i]
//     console.log(count)
//     count = count * 2
//     console.log(count)
// }

// console.log(count)
   
// let count=0
// for (let tantan of number) {
//     count += tantan
//     count *= 2
// }

// console.log(count)

// let student = {
//   name: 'Alice',
//   age: 20,
//   course: 'Computer Science'
// };
// console.log(student);


// let student = {
//   name: 'Alice',
//   age: 20,
//   course: 'Computer Science'
// };
// console.log(student);

// let timer = {
//   name :'teni',
//   age : 45,
//   state : 'lagos',
//   school : 'gic'
// }
// timer.name = 'crystal'
//  timer.age += 23
// console.log(timer)
// console.log(Object.values(timer))

// for (const key of Object.keys(timer)) {
//     console.log(`${key}: ${timer[key]}`);
// }
// const ages = Object.values(timer.age);
// const totalAge = ages.reduce((sum, age) => sum + age, 0);
// console.log(totalAge); 


// const person = {
//     name: "Alice",
//     age: 30,
//     occupation: "Engineer"
// };
// for (const [key, value] of Object.entries(person)) {
//     console.log(`${key}: ${value}`);
// }


// let persons = {
//   name: 'John',
//   address: {
//     city: 'New York',
//     zip: '10001'
//   }
// };
// console.log(persons.address.city);

// me = {
//    name: 'divine',
//    schools:{
//       primary:['honey land', 'phidel'],
//       secondary:['ambassador', 'grait'],
//       uni:['unilag']
//    },
//    age: 36,
//    hobbies: {
//       sport: ['basketball', 'football'],
//       books:{
//          science: ['the theory of everything', 'untethered soul'],
//          motivation: ['eat that frog', 'atomic habit']
//       }
//    }
// }

// const sentence =
//   `My name is ${me.name},
//     I attended ${me.schools.primary[0]} for my primary education,
//    I attended ${me.schools.secondary[0]} for my secondary education,
//     and I enjoy sport ${me.hobbies.sport[0]}.`;
// console.log(sentence);   

// document.addEventListener("keydown", function(event) {
//     if(event.key ==="f" || event.key === "F") {
//          alert("welcome Faiza");
//     }
// });
// function divide(a, b) {
//     if (b === 0) {
//         throw new Error("Cannot divide by zero!");
//     }
//     return a / b;
// }
// try {
//     let result = divide(10, 0);
//     console.log(result);
// } catch (error) {
//     console.error("Something went wrong:", error.message);
// }

// function checkAge(age) {
//     if (age < 18) {
//         throw new Error("You must be 18 or older.");
//     }
//     return "Welcome!";
// }
// try {
//     let message = checkAge(16);
//     console.log(message);
// } catch (error) {
//     console.error("Signup failed:", error.message);
// }


// async function fetchData() {
//     try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/posts');
//         const data = await response.json();
//         console.log('Data:', data);
//         see = document.getElementById('container')
//         data.forEach(element => {
//         time = document.createElement('ul')
//         time.style.backgroundColor = 'grey'
//         time.style.lifeStyle = 'none'
//         time.style.padding = '10px'
//         time.style.margin = '10px'
//         time.style.borderRadius = '10px'


//         time.innerHTML = `<li>${element.id}</li> <li>${element.title}</li>  <li>${element.body}</li>`
//         see.appendChild(time)
//         });
//     } catch (error) {
//         console.error('Error:', error);
//     }
// }
// fetchData()
//  const lime = document.addEventListener('.btn');
//     lime.addEventListener('click', fetchData);



// fetch('https://jsonplaceholder.typicode.com/photos')
//   .then(response => response.json())
//   .then(data => console.log('Data:', data))
//   .catch(error => console.error('Error:', error))

