let Reas=(props)=>{
    let {head,para,pic}=props;
    return(
        <div id="div1">
            <div id="div1a">
                <h3 id="head1">{head}</h3>
                <p id="para5">{para}</p>
                <img src={pic} id="logo" alt="err" />
            </div>
        </div>
    )
}
export default Reas;