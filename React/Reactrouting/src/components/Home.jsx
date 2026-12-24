import { Link } from "react-router-dom"

const Home = () => {
  return (
     <Link to={"/"} className="h-[90vh] w-full border bg-amber-100 p-3 flex justify-between items-center">
           <h1>my website</h1>
          </Link >
  )
}

export default Home