// import React,{useState} from "react";
// function Page()
// {
// const [pageSize,setPageSize]=useState(10);
// return(
//     <div>
//         <h3>Page Size:{pageSize}</h3>
//         <select value={pageSize} onChange={(e)=>setPageSize(Number(e.target.value))}>
//             <option value={5}>
//                 5
//             </option>
//             <option value={10}>
//                 10
//             </option>
//             <option value={15}>
//                 15
//             </option>

//         </select>
//     </div>
// )
// }
// export default Page;

// import { useState } from "react";

// function App() {
//   const [text, transform] = useAlternateCase();

//   return (
//     <div>
//       <h3>{text}</h3>
//       <button onClick={() => transform("hello")}>
//         Transform
//       </button>
//     </div>
//   );
// }

// export default App;

// function useAlternateCase() {
//   const [text, setText] = useState("");

//   const transform = (str) => {
//     let res = "";
//     for (let i = 0; i < str.length; i++) {
//       res += i % 2 === 0
//         ? str[i].toUpperCase()
//         : str[i].toLowerCase();
//     }
//     setText(res);
//   };

//   return [text, transform];
// }


