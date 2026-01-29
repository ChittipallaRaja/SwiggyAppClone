import RestaurantCard from "./RestaurantCard";
import { useState ,useEffect} from "react";
import Shimmer from "./Shimmer";
// import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";

const Body=()=>{
  //Local state variable - Super powerful variable
  const [ListOfRestaurant,setListOfRestaurant]=useState([]);
  const [filteredRestaurant,setFilteredRestaurant]=useState([]);
    
  const[searchText,setSearchText]=useState("");

  //Whenever state variables update,react triggers a reconciliation cycle(re-renders the compomnent)
  // console.log("Body Rendered");

  useEffect(()=>{
    fetchData();
  },[]);




  const fetchData=async()=>{
    const data=await fetch("https://www.swiggy.com/dapi/restaurants/search/v3?lat=17.4919409&lng=78.4008354&str=tiffins&trackingId=1994f980-71d8-3395-97f8-f0b5129d3a9a&submitAction=ENTER&queryUniqueId=e0029fab-2205-5bf9-360f-501ffac0dbb5");

    // const json =await data.json();
    // const updatedArray=[];
    // updatedArray.push(json.data.cards[3]);
    // setListOfRestaurants(updatedArray);
    // };

    const json = await data.json();
  
    //Optional Chaining
    const restaurants = json.data.cards[1].groupedCard.cardGroupMap.RESTAURANT.cards;

    setFilteredRestaurant(restaurants);
    setListOfRestaurant(restaurants);
    
  };

  const onlineStatus=useOnlineStatus();
  if(onlineStatus==false) {
    return (
      <h1>Looke like you are Offline!! check your internet connection</h1>
    )
  }

  return ListOfRestaurant.length==0 ? <Shimmer/> : (
    <div className="body" >
      <div className="filter">
        <div>
          <input 
            type="text" 
            className="search-box" 
            value={searchText} 
            onChange={(e)=>{
              setSearchText(e.target.value);
            }}
          />
          <button 
            onClick={()=>{
              //Filter the restaurant cards and update ui
              //search text
              // console.log(searchText);
              
              const filteredRestaurant=ListOfRestaurant.filter(
                (res)=>res.card.card.info.name.toLowerCase().includes(searchText.toLowerCase())
              );

              setFilteredRestaurant(filteredRestaurant);
            }}
          >Search</button>
        </div>
        <button 
            className="filter-btn" 
            onClick={()=>{
                const filteredList=ListOfRestaurant.filter(
                    (res)=>res.card.card.info.avgRating>4.5
                    
                );
                setFilteredRestaurant(filteredList)
            }}
            >

                Top Rated Restaurants  
        </button>
      </div>
      <div className="res-container">
        {
          filteredRestaurant.map((restaurant)=> (<RestaurantCard key={restaurant.card.card.info.id}  resData={restaurant}/>

          ))}
      </div>
    </div>
  );
};

export default Body;
