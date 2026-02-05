// // // // // // // // // // // // Sum of All Array Elements
// // // // // // // // // // // const arrSum = [12, -5, 8, 0, 3, -10, 7, 15];

// // // // // // // // // // // let sum=0;
// // // // // // // // // // // for(let a of arrSum)
// // // // // // // // // // // {
// // // // // // // // // // //     sum+=a;
// // // // // // // // // // // }
// // // // // // // // // // // console.log(sum);


// // // // // // // // // // // 2. Dataset – Sum of Positive Numbers (Mixed Array)

// // // // // // // // // // const arrPositive = [-12, 5, 0, 8, -3, 14, -7, 6];

// // // // // // // // // // const ans=arrPositive.reduce((sum,acc)=>{
// // // // // // // // // //     if(acc>0)
// // // // // // // // // //     {
// // // // // // // // // //         return sum+acc;
// // // // // // // // // //     }
// // // // // // // // // //     return sum;
// // // // // // // // // // },0);
// // // // // // // // // // console.log(ans);

// // // // // // // // // 3. Dataset – Sum of Negative Numbers (Mixed Array)

// // // // // // // // const arrNegative = [10, -4, -8, 0, 6, -15, 3, -2];
// // // // // // // // const ans=arrNegative.reduce((sum,acc)=>{
// // // // // // // //     if(acc<0)
// // // // // // // //     {
// // // // // // // //         return sum+acc;
// // // // // // // //     }
// // // // // // // //     return sum;
// // // // // // // // });
// // // // // // // // console.log(ans);

// // // // // // // // 4. Dataset – Highest Even Number (Using reduce)

// // // // // // // const arrHighestEven = [3, 17, 10, 8, 22, 5, 14, 22, 9];

// // // // // // // const ans=arrHighestEven.reduce((acc,val)=>{
// // // // // // //     if(val%2===0)
// // // // // // //     {
// // // // // // //         if(val>acc.max)
// // // // // // //         {
// // // // // // //             acc.max=val;
// // // // // // //         }
// // // // // // //     }
// // // // // // //     return acc;
// // // // // // // },{max:-Infinity})
// // // // // // // console.log(ans);

// // // // // // // 5. Dataset – 3rd Largest Array Element (Using reduce)
// // // // // // const arrThirdLargest = [45, 12, 78, 34, 56, 89, 23, 67];

// // // // // // const ans=arrThirdLargest.reduce((acc,val)=>{
// // // // // //     if(val>acc.max)
// // // // // //     {
// // // // // //         acc.third=acc.second;
// // // // // //         acc.second=acc.max;
// // // // // //         acc.max=val;
// // // // // //     }
// // // // // //     else if(val>acc.second && val!==acc.max)
// // // // // //     {
// // // // // //         acc.third=acc.second;
// // // // // //         acc.second=val;
// // // // // //     }
// // // // // //     else if(val>acc.third && val!==acc.second)
// // // // // //     {
// // // // // //         acc.third=val
// // // // // //     }
// // // // // //     return acc;
// // // // // // },{max:-Infinity,second:-Infinity,third:-Infinity})
// // // // // // console.log(ans);


// // // // // //Second smallest Even

// // // // // const arrSecondSmallestEven = [18, 6, 12, 4, 10, 8, 6, 20];
// // // // // const ans=arrSecondSmallestEven.reduce((acc,val)=>{
// // // // //     if(val%2===0)
// // // // //     {
// // // // //         if(val<acc.max)
// // // // //         {
// // // // //             acc.second=acc.max;
// // // // //             acc.max=val;
// // // // //         }
// // // // //         else if(val<acc.second && acc.max!==val)
// // // // //         {
// // // // //             acc.second=val;
// // // // //         }
// // // // //     }
// // // // //     return acc;
// // // // // },{max:Infinity,second:Infinity});
// // // // // console.log(ans);

// // // // //Remove Duplicate Elements from Array

// // // // const arr = [5, 3, 8, 3, 1, 5, 9, 8, 2, 1];
// // // // let index=0
// // // // for(let i=0;i<arr.length;i++)
// // // // {
// // // //     let isDuplicate=false;
// // // //     for(let j=0;j<i;j++)
// // // //     {
// // // //         if(arr[i]===arr[j])
// // // //         {
// // // //             isDuplicate=true;
// // // //             break;
// // // //         }
// // // //     }
// // // //     if(!isDuplicate)
// // // //     {
// // // //         arr[index++]=arr[i]
// // // //     }

    
// // // // }

// // // // arr.length=index
// // // // console.log(arr);

// // // // // const ans=arrRemoveDuplicates.filter((item,index)=>arrRemoveDuplicates.indexOf(item)===index)
// // // // // console.log(ans);

// // // //Remove Duplicate Even Numbers from Array

// // // const arr= [2, 4, 6, 2, 8, 4, 10, 6, 3, 5, 3, 5];
// // // let index=0;
// // // for(let i=0;i<arr.length;i++)
// // // {
// // //     let isDuplicate=false;
// // //     for(let j=0;j<i;j++)
// // //     {
// // //         if(arr[i]===arr[j])
// // //         {
// // //             isDuplicate=true;
// // //             false;
// // //         }
// // //     }

// // //     if(arr[i]%2!==0)
// // //     {

// // //         if(!isDuplicate )
// // //             {
// // //                 arr[index++]=arr[i]
// // //             }
// // //         }
// // //             else{
// // //                 arr[index++]=arr[i]
// // //             }
// // //         }

// // // arr.length=index;
// // // console.log(arr);

// // // Find Non-Repeating Elements from Array

// // const arr = [4, 5, 6, 4, 7, 8, 5, 9, 10, 8];
// // // const ans=arr.reduce((acc,val)=>{
// // //     acc[val]=(acc[val]||0)+1;
// // //     if(acc[val]===1)
// // //     {
// // //         return val;
// // //     }
// // //     return acc;
// // // },{})
// // // console.log(ans);
// // let freq={};
// // for(let a of arr)
// // {
// //     freq[a]=(freq[a]||0)+1;
    
// // }
// // for (let i in freq)
// // {
// //     if(freq[i]===1)
// //     {
// //         console.log(i);
// //         break;
        
// //     }
// // }
// // console.log(freq);


// const arr=[3,7,1,2,8,4,10,12];
// const max=12;
// const set=new Set(arr);
// let miss=[];
// for(let i=1;i<=max;i++)
// {
//     if(!set.has(i))
//     {
//         miss.push(i);
//     }
// }
// console.log(miss);


