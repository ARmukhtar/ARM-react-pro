// // import React from 'react'
// // import ButtonClicked from './ButtonClicked'
// // import OnChange from './OnChange'
// // import FormSubmit from './FormSubmit'
// // import Login from './Login'

// // // import IfElse from './ifElse'
// // // import Tenary from './tenary'
// // // import Logical from './Logical'

// // export default function App(){
// //   return (
// //     <>
// //     <div>
// //       {/* <IfElse/>

// //       <Tenary/>

// //       <Logical/> */}

// //     <ButtonClicked/>
// //     <OnChange/>

// //     <FormSubmit/>

// //     <Login/>


// //     </div>
// //     </>
// //   )
// // }


// import React from 'react'
// import SubscribeForm from './SubscribeForm'
// import LoginForm from './LoginForm'

// export default function App(){
//   return (
//     <div>
//       <h1>This is my App</h1>
//       {/* <SubscribeForm/> */}
//       <LoginForm/>
//     </div>
//   )
// }

import React from 'react'
import'./App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NavBar from './Components/NavBar'
import About from './Components/About'
import Blog from './Components/Blog'
import Services from './Components/Services'
import Home from './Components/Home'
import Contact from './Components/Contact'
import RegisterPage from './Components/RegisterPage'
export default function App() {
  return (

    // <BrowserRouter>
    //   <NavBar />
    //   <Routes>
    //     <Route path="/" element={<Home />} />
    //     <Route path="/about" element={<About />} />
    //     <Route path="/services" element={<Services />} />
    //     <Route path="/blog" element={<Blog />} />
    //     <Route path="/Contact" element={<Contact />} />
    //   </Routes>
    // </BrowserRouter>
    <RegisterPage/>
  )
}
