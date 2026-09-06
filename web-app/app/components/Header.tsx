import "../styles/header.css"
export default function HeaderComponent() {

    return (
    <>
    <div className="headerBar">
        
        <p className="headerLink">
        About
        </p>
        
        <p className="headerLink">
        Experience
        </p>

        <p className="headerLink">
        Awards
        </p>

        <p className="headerLink">
        Projects
        </p>

        <p className="headerLink">
        Skills
        </p>

        <p className="headerLink">
        Contact
        </p>

    </div>
    <div className="collapsedHeader">
        <img src="/person-svgrepo-com.svg" alt="" />
        <img src="/suitcase-svgrepo-com.svg" alt="" />
        <img src="/award-svgrepo-com.svg" alt="" />
        <img src="/project-diagram-svgrepo-com.svg" alt="" />
        <img src="/graph-svgrepo-com.svg" alt="" />
        <img src="/contact-us-filled-svgrepo-com.svg" alt="" />
    </div>
    </>
    )
}