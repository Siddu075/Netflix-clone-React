let Deta=(props)=>{
    let {ques,ans}=props;
    return(
        <>
            <div id="container">
                <details>
                <summary>{ques}</summary>
                <br /><br />
                <p id="para6">{ans}</p>
            </details>
            </div>

        </>
    )
}
export default Deta;