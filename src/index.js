import React from 'react';
import ReactDOM from 'react-dom/client';
import './App.css'
import { BrowserRouter, Routes, Route} from "react-router-dom";
import FrontPage from './Home.tsx'
import ContactUsPage from './ContactUs.tsx';
import Feedback from './Feedback.tsx';
import HelpPage from './HelpUs.tsx';
import RegisterPage  from './Authentication/Register.tsx';
import LoginPage from './Authentication/Login.tsx';
import AddListingPage from './Packages.tsx';
import SubCategory from './SubCategory.tsx';
import PlanForm from './ListingForm.tsx';
import ProfilePage from './ProfilePage.tsx';
import Mylisting from './Listings/Mylisting.tsx';
import AllListings from './Listings/allListing.tsx';
import Gallery from './CompanyData/Gallery/Gallery.tsx';
import BlogDetail from './CompanyData/Blogs/BlogDetail.tsx';
import SubcategoryListing from './SubcategoryListing.tsx';
import SuccessPage from './Success.tsx';
import AaiSugarAdvert from './Advertisement.js';
function MyRouter()
{
 return( <BrowserRouter>
  <Routes>
      <Route path='/' element={<FrontPage/>} />
      <Route path='/contact' element={<ContactUsPage/>} />
      <Route path='/feedback' element={<Feedback/>} />
      <Route path='/help' element={<HelpPage/>} />
      <Route path='/login' element={<LoginPage/>} />
      <Route path='/register' element={<RegisterPage/>} />
      <Route path='/packages' element={<AddListingPage/>} />
     <Route path="/subcategory/:type" element={<SubCategory />} />
     <Route path='/form/:planname' element={<PlanForm/>}/>
     <Route path='/profile' element={<ProfilePage/>}/>
     <Route path='/mylisting' element={<Mylisting/>}/>
     <Route path='/alllisting' element={<AllListings/>}/>
     <Route path='/gallery' element={<Gallery/>}/>
     <Route path='/blog/:id' element={<BlogDetail/>}/>
    <Route path="/:category/:subcategory" element={<SubcategoryListing />} />
    <Route path='/adv' element={<AaiSugarAdvert/>}/>
    <Route path="/successpayment/:paymentId" element={<SuccessPage />} />
        </Routes>
</BrowserRouter>)

}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
 <MyRouter/>
);


