import React, { useEffect, useState } from 'react'
import BGVIDEO from "../assets/githubvideo4.mp4"
import { Link } from 'react-router-dom'
import Appinput from '../components/Appinput'
import Navbar from '../components/Navbar'
import axios from 'axios'


const Home = () => {

  const [img, setimg] = useState("https://tse1.mm.bing.net/th/id/OIP.lJEV8azOsH7rRQJ6gmvt9gHaHa?pid=Api&P=0&h=180")

  const [Username, setUsername] = useState("");
  const [repos, setrepos] = useState(0);
  const [followers, setfollowers] = useState(0);
  const [following, setfollowing] = useState(0);
 
  const[url, seturl]= useState(" ")


  const loadUser = async (Username) => {
    try {
      const result = await axios.get(`https://api.github.com/users/${Username}`);
      setimg(result.data.avatar_url)
      setrepos(result.data.public_repos)
      setfollowers(result.data.followers)
      setfollowing(result.data.following)
      seturl(result.data.html_url)
      console.log(result.data);

    } catch (error) {
      console.log(error);
    }
  }





  return (
    <>
    <Navbar/>
    <div className='h-screen w-screen bg-black flex justify-center items-center mt-20'>
      <div className='h-full w-full absolute'>
        <video autoPlay loop muted className='h-full w-full object-contain blur-sm'>
          <source src={BGVIDEO} type="video/mp4" />
        </video>
      </div>

      <div className='h-[90%] w-[95%]   relative z-10 flex flex-col items-center justify-start'>

        <h1 className='text-6xl text-white font-bold text-center mt-12'>🔍GitFinder</h1>
        <p className='text-white mt-6'>Find GitHub repositories & AC quickly and easily with GitFinder.</p>

        <div className='flex mt-4 gap-4'>
          <Appinput placeholder='search user' type='text' onChange={(text) => setUsername(text)} />
          <button className='h-[50px] w-[8vw] bg-blue-700 rounded-[6px] border-[1px] border-solid border-white  text-white font-bold flex items-center justify-center gap-2 hover:bg-blue-900 cursor-pointer' onClick={() => loadUser(Username)}><i class="fa-solid fa-magnifying-glass"></i>Search</button>
        </div>


        <div className='h-[200px] w-[200px]  z-11 relative mt-9 rounded-full border-2 border-white/20 '>
          {img && <img src={img} alt={`${Username}'s avatar`} className='h-full w-full object-cover rounded-full' />}
        </div>

        <div className='text-white mt-8 flex gap-7 font-bold'>
          <span>Repos : {repos}</span>
          <span>Followers : {followers} </span>
          <span>Following : {following}</span>
        </div>

        <div className='relative mt-10'>
          <Link to={url}  className='text-white text-xl font-bold rounded-[6px] bg-gradient-to-b from-blue-500 to-blue-700 pt-2 pb-2 pl-4 pr-4 hover:text-gray-200'>View Profile</Link>
        </div>

      </div>


    </div>
    </>
  )
}

export default Home
