
import { TypeAnimation } from 'react-type-animation';


import './App.css'

export default function App() {

  return (
    <>
    <p id="top" className='top-0'></p>
   
     <div  className='fixed top-0 bg-gradient-to-r from-blue-950 via-black to-black h-22 w-full z-50'>
      
     <nav className=' fixed top-6 flex gap-19.5 ml-170  font-mono font-bold  z-50'>
<span
  className='text-yellow-200 font-black text-4xl text-glow hover:text-yellow-400 cursor-pointer'
  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
>
  about
</span>
      <a className= 'text-yellow-200  font-black text-bold text-4xl text-glow hover:text-yellow-400' href='#skill'>skills</a>
      <a className='text-yellow-200  font-black  text-bold text-4xl text-glow hover:text-yellow-400 ' href='#pro'>projects</a>
      <a className='text-yellow-200  font-black  text-bold text-4xl text-glow hover:text-yellow-400' href="#c">contact me</a>
      
     </nav>
     </div>
     
     {/*nav ends here */}
 

     <div   className='flex justify-center items-center mt-[200px] '>
         <div className="flex justify-center items-center  h-[350px] w-[890px] bg-gradient-to-b from-blue-950 via-black to-blue-950 rounded-full border-1 border-sky-300">
          <p  className='text-yellow-100 text-3xl  font-black'>Hi, I'm Kanva Patel ...... </p>
      <TypeAnimation 
        sequence={[

          "A full-stack developer 💻,",
          2000,
          '',
          "Passionate Coder 👨‍💻,",
          2000,
          '',
          "GYM enthusiast 🏋️‍♂️,",
          2000,
          '',
          "fascinated by Automobiles 🚗.",
          2000,
          '',
        ]}
        wrapper="span"
        speed={30}
        className="text-white text-3xl font-black"
        repeat={Infinity}
      />
    </div>
    </div>
    {/*about ends here */}
<div id="skill" className="relative w-full h-190 mt-[200px] rounded-full flex justify-around items-center  ">
  {/* IMG tag */}
  <img 
    src="/image.png"
    alt="Chitra"
    className="w-full h-full object-cover absolute top-0 left-0 opacity-22 rounded-[200px]  "
  />

  {/* Black overlay to dim image only */}
  

  {/* Overwritten Text */}
  <div  className=" grid grid-cols-3 items-center justify-around gap-25 gap-x-65 z-40 ">
    

    <button className='bg-green-300 h-18 w-48 rounded-full font-black text-[20px]'>MONGO DB🍃</button>
    <button className='bg-violet-500 h-18 w-48 rounded-full font-black text-[20px]'>EXPRESS JS⚙️</button>
    <button className='bg-gradient-to-r from-blue-600 via-green-600 to-blue-600 h-18 w-48 rounded-full font-black text-[20px]'>REACT JS⚛️</button>
    <button className='bg-red-950 h-18 w-48 rounded-full font-black text-[20px] text-white border-1 border-white'>NODE JS🌐</button>
        <button className=' h-18 w-48 rounded-full font-black text-1xl bg-sky-500 text-[20px]' >TAILWINDCSS</button>
    
    
    <button className='bg-yellow-400 h-18 w-48 rounded-full font-black text-[20px]'>C++</button>
    <button className='bg-gradient-to-r from-blue-600 via-yellow-400 to-blue-600 h-18 w-48 rounded-full font-black text-[20px]'>PYTHON</button>
        <button className= 'h-18 w-48 rounded-full font-black text-1xl bg-black text-[20px] text-purple-400 border-1 border-white'>GIT/GITHUB</button>

    <button className='bg-gradient-to-r from-green-950 via-green-900 to-blue-950 text-red-300  h-18 w-48 rounded-full font-black text-[17px] border-1 border-green-300'> ARDUINO/ESP32</button>
    
  </div>
</div>
{/*skills ends here  */}
<p id="pro"></p>


<div className='flex flex-wrap justify-center  items-center gap-36 w-[1400px] mx-auto mt-[180px]'>
  <div className='flex flex-col justify-center items-center h-48 w-86 border-2 rounded-3xl border-amber-950 
  bg-gradient-to-r  from-amber-950 via-black  to-black  grid-cols-2'>
    <a className='text-2xl font-black text-white font-mono hover:text-blue-300 underline'   href="/projects_kanva/speed_test/index.html" 
  target="_blank">Typing Speed Test</a><br></br>
    
    <p className='text-yellow-300 font-mono text-xl' >Know your typing speed in wpm.</p>
    <p className='text-cyan-200 font-mono text-xl'>HTML,CSS,JS</p>
  </div>


    <div className='flex flex-col justify-center items-center h-48 w-86 border-2 rounded-3xl border-amber-950 
  bg-gradient-to-r  from-amber-950 via-black  to-black  grid-cols-2'>
    <a className='text-2xl font-black text-white font-mono hover:text-blue-300 underline' href='/projects_kanva/api1.html' target='_blank'>Go-Pokemon</a><br></br>
    
    <p className='text-yellow-300 font-mono text-xl' >Get your wished pokemon.</p>
    <p className='text-cyan-200 font-mono text-xl'>HTML,CSS,JS,API</p>
  </div>



    <div className='flex flex-col justify-center items-center h-48 w-86 border-2 rounded-3xl border-amber-950 
  bg-gradient-to-r  from-amber-950 via-black  to-black  grid-cols-2'>
    <a className='text-2xl font-black text-white font-mono hover:text-blue-300 underline' href='/projects_kanva/ttt/ttt.html' target='_blank'>Tic-Tac-Toe</a><br></br>
    
    <p className='text-yellow-300 font-mono text-xl' >play with your friend.</p>
    <p className='text-cyan-200 font-mono text-xl'>HTML,CSS,JS</p>
  </div>



    <div className='flex flex-col justify-center items-center h-48 w-86 border-2 rounded-3xl border-amber-950 
  bg-gradient-to-r  from-amber-950 via-black  to-black  grid-cols-2'>
    <a className='text-2xl font-black text-white font-mono hover:text-blue-300 underline' href='/projects_kanva/bmi.html' target='_blank'>BMI calculator</a><br></br>
    
    <p className='text-yellow-300 font-mono text-xl' >Check your BMI.</p>
    <p className='text-cyan-200 font-mono text-xl'>HTML,CSS,JS</p>
  </div>



    <div className='flex flex-col justify-center items-center h-48 w-86 border-2 rounded-3xl border-amber-950 
  bg-gradient-to-r  from-amber-950 via-black  to-black  grid-cols-2'>
    <a className='text-2xl font-black text-white font-mono hover:text-blue-300 underline' href='/projects_kanva/k.html' target='_blank'>Snake,Water,Gun</a><br></br>
    
    <p className='text-yellow-300 font-mono text-xl' >Play with Computer.</p>
    <p className='text-cyan-200 font-mono text-xl'>HTML,CSS,JS</p>
  </div>

    


  </div>
  <p className='text-xl font-serif text-white ml-5 mt-6 animate-pulse'>Working on big projects. Launching soon!....</p>
 {/*projects ends here*/}


<div id="c" className='bg-gradient-to-r from-black via-blue-950 to-black h-[600px] w-full mt-[50px]'><br></br>
  <h1 className='text-white text-2xl font-black font-mono  ml-8'>get in touch</h1>
 <div className='bg-gradient-to-r from-black via-blue-950 to-black h-[300px] w-full flex flex-wrap justify-center  items-center gap-36 mt-10'>

  <div className='flex flex-col justify-center items-center h-[150px] w-[225px] border-2 bg-violet-950 border-violet-400  rounded-xl'>
            <a className='text-xl font-black text-white font-mono' href='tel:7975458162' target='_blank'><p className='text-2xl h-[35px] w-[38px] '>📞</p> </a><br></br>
    
    <a className='text-yellow-300 font-mono ' href='tel:7975458162' target='_blank' >+91-7975458162</a>
  </div>
  <div className= ' flex flex-col justify-center items-center bg-violet-950 h-[150px] w-[275px] border-2 border-violet-400 rounded-xl'>
    <a className='text-xl font-black text-white font-mono' href='mailto:patelkanva.technodev@gmail.com' target='_blank'><img className='h-[35px] w-[38px] rounded-[50%]' src="mail.jpg" alt="" /></a><br></br>
    
    <a className='text-yellow-300 font-mono ' href='mailto:patelkanva.technodev@gmail.com' >patelkanva.technodev@gmail.com</a>

  </div>

  <div className='flex flex-col justify-center items-center h-[150px] w-[225px] border-2 bg-violet-950 border-violet-400  rounded-xl'>
        <a className='text-xl font-black text-white font-mono' href='https://github.com/kanvapatel1234' target='_blank'><img className='h-[35px] w-[35px] rounded-[50%]' src="git.jpg" alt="" /></a><br></br>
    
    <a className='text-yellow-300 font-mono ' href='https://github.com/kanvapatel1234' target='_blank' >kanvapatel1234</a>

  </div>
   
 </div>
   <div>
    <p className='font-serif font-bold mt-24 ml-16 text-white'>Developed using React (with Vite) and styled with TailwindCSS.                
     
    </p>
    <p className='font-serif font-bold ml-15 text-white'>This is the portfolio website created by Kanva Patel. </p>
 </div>
 </div>


 





   
      

 
    


    

 
    </>
  )
}


