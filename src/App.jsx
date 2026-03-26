import React from 'react'
import Home from './Webiste/Pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import About from './Webiste/Pages/About'
import Service from './Webiste/Pages/Service'
import NotFound from './Webiste/Pages/NotFound'
import Blogs from './Webiste/Pages/Blogs'
import Booking from './Webiste/Pages/Booking'
import Contact from './Webiste/Pages/Contact'
import Events from './Webiste/Pages/Events'
import Menu from './Webiste/Pages/Menu'
import Team from './Webiste/Pages/Team'
import Testi from './Webiste/Pages/Testi'
import Dashboard from './Admin/Apages/Dashboard'
import ServiceMange from './Admin/Apages/ServiceMange'
import EventManage from './Admin/Apages/EventManage'
import MenuManage from './Admin/Apages/MenuManage'
import Register from './Webiste/Pages/Register'
import Login from './Webiste/Pages/Login'
import EventAdd from './Admin/Apages/EventAdd'
import Menuadd from './Admin/Apages/Menuadd'
import ServicesAdd from './Admin/Apages/ServicesAdd'
import BlogAdd from './Admin/Apages/BlogAdd'
import BlogManage from './Admin/Apages/BlogManage'
import TeamAdd from './Admin/Apages/TeamAdd'
import TeamManage from './Admin/Apages/TeamManage'


function App() {
  return (
    <BrowserRouter>
      <div>
        <Routes>

          {/* website Routes */}
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/service' element={<Service />} />
          <Route path='/blog' element={<Blogs />} />
          <Route path='/book' element={<Booking />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/event' element={<Events />} />
          <Route path='/menu' element={<Menu />} />
          <Route path='/team' element={<Team />} />
          <Route path='/test' element={<Testi />} />
          <Route path='/register' element={<Register />} />
          <Route path='/login' element={<Login />} />

          {/* not Found */}
          <Route path='*' element={<NotFound />} />

          {/* Admin Routes */}

          <Route path='/dash' element={<Dashboard />} />
           <Route path='/servicemange' element={<ServiceMange />} />
            <Route path='/eventsmange' element={<EventManage />} />
            <Route path='/eventadd' element={<EventAdd />} />
            <Route path='/menumanage' element={<MenuManage />} />
            <Route path='/menuadd' element={<Menuadd />} />
            <Route path="/serviceadd" element={<ServicesAdd />} />
            <Route path="/blogadd" element={<BlogAdd />} />
            <Route path="/blogmanage" element={<BlogManage />} />
            <Route path="/teamadd" element={<TeamAdd />} />
<Route path="/teammanage" element={<TeamManage />} />
            
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
