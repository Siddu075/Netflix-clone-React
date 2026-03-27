import Caro from "./Caro";
import "./Carousel.css";

function Carousel(){
    let card=[
                {
                    image:"src/assets/bolly.webp",
                    num:1
                },
                {
                    image:"src/assets/saiy.webp",
                    num:2
                },
                {
                    image:"src/assets/narasimha.webp",
                    num:3
                },
                {
                    image:"src/assets/wed.webp",
                    num:4
                },
                {
                    image:"src/assets/great.webp",
                    num:5
                },
                {
                    image:"src/assets/zende.webp",
                    num:6
                },
                {
                    image:"src/assets/king.webp",
                    num:7
                },
                {
                    image:"src/assets/raid.webp",
                    num:8
                },
                {
                    image:"src/assets/mar.webp",
                    num:9
                },
                {
                    image:"src/assets/squid.webp",
                    num:10
                }
            ]
    return(
        <>
            <div id="bord"></div>
            <br /><br />
            <h2>Trending Now</h2>
            <br /><br />
            <div id="innercard">
                {card.map((obj,ind)=>{
                    let {image,num}=obj;
                    return <Caro  key={ind} image={image} num={num}/>
                })}
            </div>
        </>
    )    
}
export default Carousel;