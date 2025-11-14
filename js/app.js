
/*
*Javascript basics 
*/
//Primitives data types

console.log("Js veikia"); // Isvedame i console

/*
console.log("test");
console.log("test");
console.log("test");
console.log("test");*/

let firstName = "Deimante"; 
let lastName ="Bakunaite";
let Email = "deimante@gmail.com";

console.log("Vartotojo vardas ir pavarde:"+firstName,lastName);
console. log(Email);
let vat= 1.21;
let count = 12;
let price =12.45;
let total = count * price;
vat = 1.30;
//let status = true;
//boolem

//                0       1            2
let students =["Ieva", "Karolina", "Belvita"];
let student = {
    id:111,
    firstName:"Petras",
    lastName: "Petraitis",
    age: 25
}

console.log(`Vartotojo vardas yra: ${firstName}. Pavarde: ${lastName}.Email:${Email}, Moketina suma ${count * price}`)


console.log(`Vartotojo vardas yra: ${firstName}. Pavarde: ${lastName}.Email:${Email}. Moketina suma su PVM: ${total * vat}`)

console.log(`Studentai: ${students[1]}`)
console.log("Vardo pirma raide:"+ firstName [0]);
console.log(`Studento profilis: ID: ${student.id}, Vardas: ${student,firstName}`)

console.log(firstName.length)
console.log(firstName.toUpperCase())

console.log(typeof firstName);
console.log(typeof price);
console.log(typeof student);


console.log(count++) //isvesk ir padidink vienetu. isvedimas: 12 ir padidina vienetu
console.log(count)  //isveda 13

console.log(++count)// padidink vienetu ir isversk 
console.log(--count)
console.log(--count) //mazina po viena
console.log(--count)
console.log(--count)


let studentResulst = 8.5;   //Daugyba
let superNumber = 0.5;
 studentResulst *= 0.5;
console.log(studentResulst)


let playerOneResult = '10';   //Ligybe
let playerTwoResult = 10;
console.log( playerOneResult == playerTwoResult);


let bookTitle = "Labai idomi knyga, kurios pavadinimas yra: \"DI age\"";
console.log(bookTitle);


//Eilučių ypatybės ir metodai

var vardas = 'Bilas';
var pavarde ='Pavardenis'
console.log(vardas.length);
 console.log(vardas[3]);
 console.log(vardas.indexOf("las"));
 console.log(vardas.slice(0,2));

 console.log(vardas.toLowerCase());  // output'as: "bilas"
 console.log(vardas.toUpperCase());  // output'as: "BILAS

 var pakeistasVardas = vardas.replace("Bi","Gi");
 console.log(pakeistasVardas);  // output'as: "Gilas"


//MASYVAI

let sales =["Sausis", "Vasaris", "Kovas", "Gruodis"];
console.log("Pardavimu menesiu skaicius: "+ sales.length);

let users = "Ieva, jonas, karolina, karolis";

users = users.split(","); ///Konvertuojam is string i array

console.log(typeof users)
console.log("Vartotojai: " + users)

/*sales = sales.join();  //konvertuojam is arry i sring 

console.log(typeof sales);
console.log("Pardavimu menesiai :" + sales)*/


//Nauju masyvu elementu pridejimas

console.log("Pardavimai pries pradedant naujus menesius: "+sales)
sales.push("Rugpjutis"); //pridedam i masyvo gala
sales.push("Rugsejis")
sales.push("birzelis")
console.log("Pardavimai po pridejimo: "+sales)
sales.pop()//pasalinam paskutini masyvo elementa

sales.shift() //pasalina pirma elementa
console.log("Pardavimai po menesio salinimo: "+sales)
sales.unshift("Naujas sausis");
console.log("Galutinis menesiu sarasas: "+sales)

let salesData ='';
if(sales.length>11){
    console.log("Pardavimu menesiai sukurti")
}else{
    console.log("Trukstra pardavimu menesiu")
}

if(sales.length>11 || sales.length>4){
    console.log("Pardavimu menesiai sukurti")
    if(sales.length>5){
        console.log("Yra daugiau nei penki menesiai")
}
}
else if(sales.length >7){
    console.log("Yra daugiau nei 5 menesiai else if")
}
else{
    console.log("Trukstra pardavimu menesiu")
}


function  syHallo(name){  //funkcijos sukurimas
    return name
} 
 function sum(a,b){
    return a+b
 }

 function checkLengh(text){
    return text.length
 }

//funkcijos iskvietimas

console.log(checkLengh("bla bla bla bla"));


///UZDUOTYS

/*1.The parameter weekday is true if it is a weekday, and the parameter vacation is true if we are on vacation. We sleep in if it is not a weekday or we're on vacation. Return true if we sleep in.
 
sleepIn(false, false) → true
sleepIn(true, false) → false
sleepIn(false, true) → true*/


function sleepIn(weekday, vactions){
    if(!weekday || vactions){
        return true
    }
     return false;
}
console.log(sleepIn(false,false))
console.log(sleepIn(true,false))
console.log(sleepIn(false, true))



/* 2. Given an int n, return the absolute difference between n and 21, except return double the absolute difference if n is over 21.
 
diff21(19) → 2
diff21(10) → 11
diff21(21) → 0*/

function diff21(n){
    if(n>21){
        return (21-n)*2;
    }else{
        return 21-n;
    }
}

console.log(diff21(19));
console.log(diff21(10));
console.log(diff21(21));



/* 3. Given an int n, return true if it is within 10 of 100 or 200. Note: Math.abs(num) computes the absolute value of a number.
 
nearHundred(93) → true
nearHundred(90) → true
nearHundred(89) → false*/

function nearHundred(n){
        return (Math.abs (100-n)<=10)||
        (Math.abs(200 -n)<=10);
}
console.log(nearHundred(93));
console.log(nearHundred(90));
console.log(nearHundred(89));


/* 4. Given a string, take the last char and return a new string with the last char added at the front and back, so "cat" yields "tcatt". The original string will be length 1 or more.
 
backAround("cat") → "tcatt"
backAround("Hello") → "oHelloo"
backAround("a") → "aaa"*/




function missingChar (str){
    let last = str.substring(str.length - 1);
      return last+ str + last

}
console.log(missingChar("cat"));
console.log(missingChar("Hello"));
console.log(missingChar("a"));





/* 5. Given a string, return true if the string starts with "hi" and false otherwise.
 
startHi("hi there") → true
startHi("hi") → true
startHi("hello hi") → false*/


function startHi(helloHi, hi, helloHi){
    if(!helloHi || hi){
        return true
    }else{
    return false
    }
}
console.log(startHi("hiThere"));
console.log(startHi("hi"));
console.log(startHi("hello hi"));


/* 6. Return true if the given string begins with "mix", except the 'm' can be anything, so "pix", "9ix" .. all count.
 
mixStart("mix snacks") → true
mixStart("pix snacks") → true
mixStart("piz snacks") → false*/


function mixStart(str){
    if(str.length <3) return false;
    let symbols = str.substring(1,3);
    if(symbols == "ix"){
        return true
    }else{
        return false
    }
}
console.log(mixStart("mix snacks"));
console.log(mixStart("pix snacks"));
console.log(mixStart("piz snacks"));





