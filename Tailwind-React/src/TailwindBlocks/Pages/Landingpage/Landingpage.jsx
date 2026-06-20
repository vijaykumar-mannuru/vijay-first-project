import React from "react";
import Navbar from "../../Components/Navbar/Navbar";
import Herosection from "../../Components/Herosection";
import Contentsection from "../../Components/Contentsection";
import Gallerysection from "../../Components/Gallery";
import Hoversection from "../../Components/Hoversection";
import Eachersection from "../../Components/Eachersection";
import Team from "../../Components/Team";
import Test from "../../Components/Testmonial";
import Contact from "../../Components/Contact";
import Etor from "../../Components/Etor";
function Landingpage(){
   return(
    <>
    <Navbar/>
    <Herosection/>
    <Contentsection/>
    <Herosection/>
    <Gallerysection/>
    <Hoversection/>
    <Eachersection/>
    <Team/>
    <Test/>
    <Contact/>
    <Etor/>
    </>
   )
}
export default Landingpage;