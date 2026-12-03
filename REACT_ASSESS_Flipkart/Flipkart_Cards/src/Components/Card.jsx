function Card(props)
{
    return (
        <>
            <div className="cd">
            <img src={props.image} />
            <h3>{props.desc}</h3>
            </div>
            
            
        </>
    )
}
export default Card