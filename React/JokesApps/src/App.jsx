import { useState } from "react"

function App() {
  const [setup,setsetup]=useState("");
  const[delivery,setdelivery]=useState("");

  const [isloading,setisloading]=useState(false);
  const fetchJokes=async()=>{
    setisloading(true);
    try{
      async function getNewjoke() {
  try {
    const response = await fetch(
      "https://v2.jokeapi.dev/joke/Any?type=twopart",
    );
    const data = await response.json();
   setsetup(data.setup);
   setdelivery(data.delivery)
  } catch (e) {
    console.log(e.message);
  } finally {
    setisloading(false);
  }
};


    useEffect(() => {
    fetchJokes();
    return () => {
      setSetup("");
      setDelivery("");
    };
  }, []);

  return (
    <>
      {isloading ? (
        <h1>Loading ...</h1>
      ) : (
        <div>
          <div>{setup}</div>
          <div>{delivery}</div>
        </div>
      )}
    </>
  );
};

export default App;