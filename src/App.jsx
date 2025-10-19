import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [userdata, setuserdata] = useState([]);
const [index,setindex]=useState(1)
  const GetData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`);
    setuserdata(response.data);
    console.log(response.data);
  };
 useEffect(function(){
  GetData()
 },[index])
  let printuserdata = "No User Available";
  if (userdata.length > 0) {
    printuserdata = userdata.map((elem, idx) => {
      return (
        <div key={idx} className="w-60  overflow-hidden rounded-lg text-center ">
          <a href={elem.url} target="_blank">
             <img
            src={elem.download_url}
            alt=""
            className="w-full h-48 object-cover"
          />
          </a>
         
          <h1 className="text-white mt-2 font-semibold">{elem.author},{elem.id}</h1>
        </div>
      );
    });
  }

  return (
    <>
      <div className="bg-black text-white min-h-screen px-20 pt-7">
        <h1 className="fixed">{index}</h1>

        {/* Show images row-wise */}
        <div className="flex flex-wrap gap-6 ">
          {printuserdata}
        </div>
        <div className="flex justify-center items-center p-4 gap-7" >
        <button 
        onClick={()=>{
          if(index>1){
            setindex(index-1)
          }
        }} 
        className="cursor-pointer active:scale-95 bg-amber-400 px-4 py-2 rounded text-3xl text-black">Previous</button>
        <button
        onClick={()=>{setindex(index+1)}}
        className="cursor-pointer active:scale-95 bg-amber-400 px-4 py-2 rounded text-3xl text-black">Next</button>
      </div>
      </div>
      
    </>
  );
}

export default App;

