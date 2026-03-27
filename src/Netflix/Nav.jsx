import "./Nav.css"
function Nav(){
    return(
        <nav>
            <div className="div1">
                <img src="https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2025-08-26/consent/87b6a5c0-0104-4e96-a291-092c11350111/0198e689-25fa-7d64-bb49-0f7e75f898d2/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png"  height={120} width={180} alt="" />
            </div>
            <div id="navbar">
            <div className="btn1">
                <img src="src\assets\tr.svg"  id="logo" height={20} width={30} alt="" />
                <select name="" id="eng">
                    <option value="English">English</option>
                    <option value="Hindi">हिंदी</option>
                </select>
            </div>
                <button id="signin">Sign In</button>
            </div>
            
        </nav>
    )
}
export default Nav;