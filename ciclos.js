/*let num = 1;
console.log(num); 1
num += 1;
console.log(num); 1
num += 1;
console.log(num); 1
num += 1;
console.log(num); 1
num += 1;
console.log(num); 1
num += 1;
console.log(num); 1
num += 1;
console.log(num); 1
num += 1;
console.log(num); 1
num += 1;
console.log(num); 1
num += 1;
console.log(num); 1
num += 1; 
let num= 100;          //Valor inicial
while (num>=0){    // Condición VERDADERA
    console.log(num);
    num -= 10; 
}
let num = 2;        //valor inicial
do{
    console.log(num);
    num += 2;
}while(num=30);
for(let num=1;num<=30;num+=2){
console.log(num);
}*/

let tipo1, tipo2, tipo3, cant1, cant2, cant3,canttotal, precioT;
let frec, dia;
do{
    cant1 = prompt('Cantidad de huevos A');
    } while (cant1<0);
    do{
    cant2 = prompt('Cantidad de huevos AA');
    } while (cant2<0);
    do{
    cant3 = prompt('Cantidad de huevos AAA');
    } while (cant3<0);
    do{
        Frec = prompt('Si es cliente frecuente digite 1, de lo contrario 0:');
    } while (frec!= 1 && frec!= 0 );
    do {
        dia = prompt('Digite uno si compró de L-V; 2 si compró el sábado; 3 si compró el Domingo');
    } while (dia <1 || dia>3);
