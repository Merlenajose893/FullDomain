// // // // // // function print1ToN(n)
// // // // // // {
// // // // // //     if(n===0) return ;
// // // // // //     console.log(n);
// // // // // //     print1ToN(n-1)
    
// // // // // // }
// // // // // // console.log(print1ToN(5));


// // // // // // 2. Sum of first N numbers

// // // // // function sumOfNatural(n)
// // // // // {
// // // // //     if(n===0) return 0;
// // // // //     return n+sumOfNatural(n-1);
// // // // // }

// // // // // console.log(sumOfNatural(10));

// // // // // 3. Factorial of a number

// // // // function factorail(n)
// // // // {
// // // //     if(n===0) return 1;
// // // //     return n*factorail(n-1);
// // // // }

// // // // console.log(factorail(5));

// // // // Reverse a string

// // // function revStr(str)
// // // {
// // //     if(str.length===0) return "";
// // //     return revStr(str.slice(1))+str[0]
// // // }

// // // console.log(revStr("hello"));

// // // 5. Count digits in a number

// // function countNumberOfDigits(n)
// // {
// //     if(n===0) return 0;
// //     return n+countNumberOfDigits(n/10);

// // }
// // console.log(countNumberOfDigits(123));

// function countNumberOfDigits(n) {
//     if (n === 0) return 1;
//     return 1 + countNumberOfDigits(Math.floor(n / 10));
// }

// console.log(countNumberOfDigits(12345));

