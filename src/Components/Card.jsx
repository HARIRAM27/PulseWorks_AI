function Card(props)
{
    console.log(props.image)
    return(
        <>
        <div className="Cd">
            <h1>{props.name}</h1>
            <img src={props.image} alt="" />
            <h1>{props.price}</h1>
        </div>
        </>
    )
}

export default Card;