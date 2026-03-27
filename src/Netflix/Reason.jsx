import Reas from "./Reas";
import "./Reason.css";
function Reason(){
    let rlist=[
        {
            head:"Enjoy on your TV",
            para:"Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
            pic:"logo"
        },
        {
            head:"Download your shows to watch offline",
            para:"Save your favourites easily and always have something to watch.",
            pic:"logo"
        },
        {
            head:"Watch everywhere",
            para:"Stream unlimited movies and TV shows on your phone, tablet, laptop and TV.",
            pic:"logo"
        },
        {
            head:"Create profiles for kids",
            para:"Send kids on adventures with their favourite characters in a space made just for them — free with your membership.",
            pic:"logo"
        }
    ];
    return(
        <>
            <br /><br />
            <h2>More Reasons to join</h2>
            <br /><br />
            <br /><br />
            <div id="watch">
                {rlist.map((obj,ind)=>{
                    let {head,para,pic}=obj;
                    return <Reas  key={ind} head={head} para={para} pic={pic}/>
                })}
            </div>
        </>
    )
}
export default Reason;