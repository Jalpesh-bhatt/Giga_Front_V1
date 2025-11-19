import React from 'react';
import { Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Footer from './FrontPage/Footer.tsx';
import Content from './FrontPage/Content.tsx';
import Header from './FrontPage/Header.tsx';
export default function FrontPage() {
  return (
    <>
     <Header/>  
     <Content/>
     <Footer/>   
    </>
  );
}
