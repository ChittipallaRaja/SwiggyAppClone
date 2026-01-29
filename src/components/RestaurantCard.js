import { CON_URL } from "../utils/constants";
import noImage from "../asserts/no-image.png";

const RestaurantCard=(props)=>{
  const {resData}=props;


  const {
    cloudinaryImageId,
    name,
    cuisines,
    avgRating,
    costForTwo,
  } = resData.card.card.info;

  return (
    <div className="res-card" style={{backgroundColor:"#f0f0f0"}}>
      <img 
        className="res-logo" 
        alt="res-logo" src={cloudinaryImageId?CON_URL+cloudinaryImageId : noImage}/>
      <h3>{name}</h3>
      <h4>{cuisines.join(" , ")}</h4>
      <h4>{avgRating} stars</h4>  
      <h4>{costForTwo}</h4>
    </div>
  );
};


export default RestaurantCard;