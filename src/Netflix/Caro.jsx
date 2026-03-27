let Caro=(props)=>{
    let {image,num}=props;
    return(
        <div id="outer">
            
            <div className="card">
            <img src={image} alt=""  height={350} width={250}/>
            <p id="para4">{num}</p>
        </div>
        </div>
    )
}
export default Caro;