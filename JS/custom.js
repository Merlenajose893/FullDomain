// // // // // // // // // //custom map function 


// // // // // // // // // function myMap(arr,cb)
// // // // // // // // // {
// // // // // // // // //     let res=[];
// // // // // // // // //     for(let i=0;i<arr.length;i++)
// // // // // // // // //     {
// // // // // // // // //         res.push(cb(arr[i]));
// // // // // // // // //     }

// // // // // // // // //     return res;
// // // // // // // // // }

// // // // // // // // // const arr=[1,2,3,4];
// // // // // // // // // const res=myMap(arr,function(x){
// // // // // // // // //     return x*2;
// // // // // // // // // })

// // // // // // // // // console.log(res);


// // // // // // // // //custom filter function

// // // // // // // // function myFilter(arr,cb)
// // // // // // // // {
// // // // // // // //     let res=[];
// // // // // // // //     for(let i=0;i<arr.length;i++)
// // // // // // // //     {
// // // // // // // //         if(cb(arr[i]))
// // // // // // // //         {
// // // // // // // //             res.push(arr[i])
// // // // // // // //         }
// // // // // // // //     }

// // // // // // // //     return res;
// // // // // // // // }


// // // // // // // // const arr=[1,2,3,4,5];
// // // // // // // // const res=myFilter(arr,function (x)
// // // // // // // // {
// // // // // // // //     return x%2===0
// // // // // // // // });
// // // // // // // // console.log(res);

// // // // // // // //CUSTOM REDUCE FN
// // // // // // // function myReduce(arr,cb,i)
// // // // // // // {
// // // // // // //     let acc=i;
// // // // // // //     for(let i=0;i<arr.length;i++)
// // // // // // //     {
// // // // // // //         acc=cb(acc,arr[i]);
// // // // // // //     }
// // // // // // //     return acc;
// // // // // // // }


// // // // // // // let arr=[1,2,3,4,5];
// // // // // // // let res=myReduce(arr,(acc,curr)=>acc+curr,0);
// // // // // // // console.log(res);


// // // // // // //Array .some

// // // // // // function mySome(arr,cb)
// // // // // // {
// // // // // // for(let i=0;i<arr.length;i++)
// // // // // // {
// // // // // //     if(cb(arr[i]))
// // // // // //     {
// // // // // //         return true;
// // // // // //     }
// // // // // // }

// // // // // // return false;
// // // // // // }


// // // // // // let arr=[1,2,3,4,5];
// // // // // // let res=mySome(arr,(x=>x<0));
// // // // // // console.log(res);

// // // // // //Array.every

// // // // // function myEvery(arr,cb)
// // // // // {
// // // // //     for(let i=0;i<arr.length;i++)
// // // // //     {
// // // // //         if(!cb(arr[i]))
// // // // //         {
// // // // //             return false;
// // // // //         }
// // // // //     }
// // // // //     return true;
// // // // // }

// // // // // let arr=[10,20,30,40];
// // // // // let res=myEvery(arr,(v=>v>10));
// // // // // console.log(res);


// // // // //Currying

// // // // function add(a)
// // // // {
// // // //     return function (b)
// // // //     {
// // // //         return a+b;
// // // //     }
// // // // }

// // // // console.log(add(5)(4))


// // // function double(x)
// // // {
// // //     return x*2;
// // // }

// // // function square(x)
// // // {
// // //     return x*x;
// // // }

// // // console.log(square(double(3)));


// // //Memoization

// // function Add()
// // {
// //     let cache={};
// //     return function (n)
// //     {
// //         if(cache[n])
// //              return cache[n];
// //             cache[n]=n+10;
// //             return cache[n]
// //     }
// // }

// // const add=Add();
// // console.log(add(10));



// //Debounce

// function debounce(fn,delay)
// {
//     let timer;
//     return function()
//     {
//         clearTimeout(timer)
//         timer=setTimeout(fn,delay);
//     }
// }

// function sayHellp(name)
// {
//     console.log("Hello"+name+"at"+new Date().toLocaleDateString());

    
// }

// const debouncedHello=debounce(sayHellp,1000);
// debouncedHello("Alice")


