'use client'
import "../styles/header.css"
export default function HeaderComponent() {

    return (
    <>
    <div className="headerBar">
        
        <p    onClick={() => {document.getElementById("biography")?.scrollIntoView({behavior: "smooth"});}} className="headerLink">
        About
        </p>
        
        <p className="headerLink" onClick={() => {document.getElementById("experience")?.scrollIntoView({behavior: "smooth"});}}>
        Experience
        </p>

        <p className="headerLink" onClick={() => {document.getElementById("awards")?.scrollIntoView({behavior: "smooth"});}}>
        Awards
        </p>

        <p className="headerLink" onClick={() => {document.getElementById("projects")?.scrollIntoView({behavior: "smooth"});}}>
        Projects
        </p>

        <p className="headerLink" onClick={() => {document.getElementById("skills")?.scrollIntoView({behavior: "smooth"});}}>
        Skills
        </p>

        <p className="headerLink" onClick={() => {document.getElementById("contact")?.scrollIntoView({behavior: "smooth"});}}>
        Contact
        </p>

    </div>
    <div className="collapsedHeader">
        <img src="/person-svgrepo-com.svg" alt="" onClick={() => {document.getElementById("biography")?.scrollIntoView({behavior: "smooth"});}}/>
        <img src="/suitcase-svgrepo-com.svg" alt="" onClick={() => {document.getElementById("experience")?.scrollIntoView({behavior: "smooth"});}}/>
        <img src="/graph-svgrepo-com.svg" alt="" onClick={() => {document.getElementById("skills")?.scrollIntoView({behavior: "smooth"});}}/>
        <img src="/award-svgrepo-com.svg" alt="" onClick={() => {document.getElementById("awards")?.scrollIntoView({behavior: "smooth"});}}/>
        <img src="/project-diagram-svgrepo-com.svg" alt="" onClick={() => {document.getElementById("projects")?.scrollIntoView({behavior: "smooth"});}}/>
        <img src="/contact-us-filled-svgrepo-com.svg" alt="" onClick={() => {document.getElementById("contact")?.scrollIntoView({behavior: "smooth"});}}/>
    </div>
    </>
    )
}