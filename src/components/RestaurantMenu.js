import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import useRestaurantMenu from "../utils/useRestaurantMenu";

const RestaurantMenu=()=>{

    const {resId}=useParams();

    const resInfo=useRestaurantMenu(resId);

    if(resInfo==null) return <Shimmer/>;
    
    const {name,cuisines,costForTwoMessage}=resInfo.data.cards[4].groupedCard.cardGroupMap.REGULAR.cards[1].card.card.itemCards[0].card.info;

    const itemCards=resInfo.data.cards[4].groupedCard.cardGroupMap.REGULAR.cards[1].card.card.itemCards;
    // return (
    //     <div className="menu">
    //         <h1>{name}</h1>
    //         <p>
    //             {cuisines.join(", ")}-{costForTwoMessage}
    //         </p>
    //         <h2>Menu</h2>
    //         <ul>
    //             {
    //                 itemCards.map((item)=>(
    //                     <li key={item.card.info.id}>
    //                         {item.card.info.name}-{"Rs."}
    //                         {item.card.info.price/100 || itemm.card.info.defaultPrice/100}
    //                     </li>
    //                 ))
    //             }
    //         </ul>
    //     </div>
    // )
    return (
        <div className="menu">
            <h1>Name of Restaurant</h1>
            <p>Menu</p>
            <ul>
                <li>Biryani</li>
                <li>Burgers</li>
                <li>Diet</li>
            </ul>
        </div>
    );
};

export default RestaurantMenu;