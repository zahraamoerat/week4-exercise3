//creating a global variable calle global count  
let globalCount = 0; //i used let because Matthew said that var might cause some issues later

//creating a function that demonstrates local scope

function localScope(){
  let localCount = 10;
  console.log(`local count:`, localCount)
  console.log(`global count:`, globalCount)

}
localScope(); // this function is able to call both variables. This proves that 'globalCount' is a global scope because you are able to envoke it from inside a function

//localCount();  //--> this shows an error which proves that it is locally scoped as it cannot be called.

//creating a function that modifies both the local and global scope
function modify(){
  let localCount = 4
  globalCount++;
  console.log(`Showing Modified localCount from inside the function: `, localCount)
  console.log(`Showing Modified globalCount from inside the function: `, globalCount)
}

modify();
//console.log(`Showing Modified localCount from outside the function: `, localCount)
console.log(`Showing Modified globalCount from outside the function: `, globalCount)//This will still show an errow statement because this is calling a local scope.

//creating a student constructtor function

function Student(first, last, age, faculty){
  this.firstName = first;
  this.lastName = last;
  this.age = age;
  this.faculty = faculty;
}

// creating several student instances
let student1 = new Student('Aou', 'Thanaboon', '26', 'Fine and Applied Arts')
console.log(`Student 1: `)
console.log(`First Name: ${student1.firstName}`)
console.log(`Last Name: ${student1.lastName}`)
console.log(`Age: ${student1.age}`)
console.log(`Faculty: ${student1.faculty}`)

let student2 = new Student('Pond', 'Naravit', '25', 'Engeneering')
console.log(`Student 2: `)
console.log(`First Name: ${student2.firstName}`)
console.log(`Last Name: ${student2.lastName}`)
console.log(`Age: ${student2.age}`)
console.log(`Faculty: ${student2.faculty}`)


let student3 = new Student('Joong', 'Archen', '25', 'Media and Design')
console.log(`Student 3: `)
console.log(`First Name: ${student3.firstName}`)
console.log(`Last Name: ${student3.lastName}`)
console.log(`Age: ${student3.age}`)
console.log(`Faculty: ${student3.faculty}`)


let student4 = new Student('Santa', 'Pongsapak', '22', 'Communication Studies')
console.log(`Student 4: `)
console.log(`First Name: ${student4.firstName}`)
console.log(`Last Name: ${student4.lastName}`)
console.log(`Age: ${student4.age}`)
console.log(`Faculty: ${student4.faculty}`)



// creating an object literal with nested properties

let person = {
  name: 'Zahraa',
  surname: 'Moerat',
  favouriteColor: 'Black',
  contact: {
    email: 'fakeemail@gmail.com',
    phone: '012-345-6789'
  }
}
let {name,surname,favouriteColor,fullName,contact} = person
console.log(`My name is ${name}. My surname is ${surname} and my favourite colour is ${favouriteColor}. My email is ${contact.email} and my phone number is ${contact.phone}.`)

