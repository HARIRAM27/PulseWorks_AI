import Card from "./Card"

function Popular()
{
    return (
        <>
        <h3 id = "pop">Popular nearby</h3>
        
            <div className="white">
            <Card image = "https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/x/8/s/8-atg-496-8-action-white-original-imahsmq9gahay5jn.jpeg?q=70" desc = "Men's Shoe"/>
            <Card image = "https://rukminim2.flixcart.com/image/612/612/xif0q/watch/c/f/k/1-9197-naviforce-men-original-imahft9zpvu6vdph.jpeg?q=70" desc = "Deal of day"/>
            <Card image = "https://rukminim2.flixcart.com/image/612/612/xif0q/trouser/g/v/r/32-rmts04690-b7-raymond-original-imagszkmrdyrpdez.jpeg?q=70" desc = "Men's Wear"/>
            <Card image = "https://rukminim1.flixcart.com/image/1536/1536/xif0q/mouse/v/k/w/-enriched-transparent-original-imahghrbgxytd93z.png?q=90" desc = "Electronics"/>
            </div>
        
        </>
    )
}

export default Popular