import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router-dom'
import Home from './components/Home/Home'
import About from './components/About/About.jsx'
import Workouts from './components/Workouts.jsx'
import Nutrition from './components/Nutrition.jsx'
const router =createBrowserRouter(
createRoutesFromElements(
<Route path='/' element={<App />}>
<Route path='' element={<Home />} />
<Route path='about' element={<About />} />
<Route path='nutrition' element={<Nutrition />} />
<Route path='workouts' element={<Workouts />} />
</Route>
        )
)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
<RouterProvider router={router}></RouterProvider>
  </React.StrictMode>,
)
