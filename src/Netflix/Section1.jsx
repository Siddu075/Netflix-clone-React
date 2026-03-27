import "./Section1.css";
function Section1(){
    return(
        <div id="section1">
            <div id="innersec">
                <h1 className="head1">Unlimited movies, </h1>
                <h1 className="head1">TV shows and more</h1>
                <br />
            <p id="para1"><b>Starts at ₹149. Cancel at any time.</b></p>
            <br /><br />
            <p id="para2">Ready to watch? Enter your email to create or restart your membership.</p>
            <br />
           <div id="st">
             <input type="email" placeholder="Email address"/>
            <button>Get Started </button>
           </div>
            </div>
        </div>
    )
}
export default Section1;