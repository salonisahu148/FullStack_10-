import { useEffect,useState } from "react";


function App() {
  const [setup, setsetup] = useState("");
  const [delivery, setdelivery] = useState("");

  const [isloading, setisloading] = useState(false);
  const fetchJokes = async () => {
    setisloading(true);

    try {
      const response = await fetch(
        "https://v2.jokeapi.dev/joke/Any?type=twopart",
      );
      const data = await response.json();
      setsetup(data.setup);
      setdelivery(data.delivery);
    } catch (e) {
      console.log(e.message);
    } finally {
      setisloading(false);
    }
  };

  useEffect(() => {
    fetchJokes();
    return () => {
      setsetup("");
      setdelivery("");
    };
  }, []);

  
     return (
  <div className="relative min-h-screen flex items-center
    justify-center overflow-hidden p-5
    bg-gradient-to-br from-indigo-950 via-purple-700 to-pink-500">

    {/* Background dotted pattern */}
    <div className="absolute inset-0 opacity-20
      bg-[radial-gradient(white_1px,transparent_1px)]
      bg-[size:24px_24px]">
    </div>

    {/* Glowing background shapes */}
    <div className="absolute top-10 left-10 w-40 h-40
      bg-yellow-400 rounded-full blur-3xl opacity-60">
    </div>

    <div className="absolute bottom-10 right-10 w-56 h-56
      bg-cyan-400 rounded-full blur-3xl opacity-50">
    </div>

    <div className="absolute top-1/4 right-10 text-5xl
      rotate-12 animate-bounce">
      😂
    </div>

    <div className="absolute bottom-1/4 left-10 text-5xl
      -rotate-12 animate-pulse">
      🤣
    </div>

    <div className="absolute top-10 right-1/4 text-4xl
      animate-pulse">
      ✨
    </div>

    <div className="absolute bottom-10 left-1/4 text-4xl
      animate-bounce">
      ⭐
    </div>

    {/* Main Joke Card */}
    <div className="relative z-10 w-full max-w-lg
      bg-white/20 backdrop-blur-xl rounded-3xl
      border border-white/40 shadow-2xl p-8 text-center">

      <div className="text-7xl mb-4 animate-bounce">
        😂
      </div>

      <h1 className="text-4xl font-extrabold text-white
        drop-shadow-lg mb-2">
        Joke Generator
      </h1>

      <p className="text-yellow-200 text-lg mb-6">
        ✨ Smile, Laugh, Repeat! ✨
      </p>

      <div className="bg-white rounded-2xl p-6 shadow-xl
        min-h-[160px] flex flex-col items-center
        justify-center">

        {isloading ? (
          <p className="text-purple-600 text-xl
            font-bold animate-pulse">
            Loading joke...
          </p>
        ) : (
          <>
            <div className="text-xl font-bold text-gray-800">
              {setup}
            </div>

            <div className="text-lg text-purple-600
              font-semibold mt-4">
              {delivery}
            </div>
          </>
        )}

      </div>

      <button
        onClick={fetchJokes}
        disabled={isloading}
        className="mt-6 px-10 py-3 rounded-full
          bg-gradient-to-r from-yellow-400 to-orange-500
          text-white text-lg font-bold shadow-lg
          hover:scale-110 hover:shadow-xl
          active:scale-95 transition-all duration-300
          disabled:opacity-50"
      >
        🎲 Next Joke
      </button>

    </div>
  </div>
);
  
   
}

export default App;
   
