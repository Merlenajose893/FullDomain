// // // // // // const strVowels = "Hello World";
// // // // // // let vCount=0,cCount=0;
// // // // // // for(let a of strVowels)
// // // // // // {
// // // // // //     if("aeiouAEIOU".includes(a))
// // // // // //     {
// // // // // //         vCount++;
// // // // // //     }
// // // // // //     else{
// // // // // //         cCount++;
// // // // // //     }
// // // // // // }

// // // // // // console.log(vCount,cCount);


// // // // // // 2. Reverse a String (No Built-in Reverse)

// // // // // const str = "JavaScriptLogic";

// // // // // let rev="";
// // // // // for(let i=str.length-1;i>=0;i--)
// // // // // {
// // // // //     rev+=str[i];
// // // // // }
// // // // // console.log(rev===str);

// // // // // Find String Length (Without .length)

// // // // const strLength = "Frontend";
// // // // let count=0;
// // // // for(let a of strLength)
// // // // {
// // // //     count++;
// // // // }
// // // // console.log(count);

// // // // 5. Count Words in a Sentence

// // // const strWords = "Learning JavaScript is fun";

// // // const ans=strWords.split(" ");
// // // console.log(ans.length);

// // // Replace Spaces with -
// // const strReplaceSpaces = "Full Stack Developer";

// // const ans=strReplaceSpaces.replaceAll(" ","-");
// // console.log(ans);

// // 7. Convert to Uppercase (Without .toUpperCase())

// const strUppercase = "brocamp learning";
// for(let a of strUppercase)
// {
//     const ans=a.charCodeAt();
//     if(ans)
    
// }

// Remove Duplicates from String


const str="programming";
let ans="";
for(let a of str)
{
    if(!ans.includes(a))
    {
        ans+=a;
    }
}
console.log(ans)