import propertiesData from "../../data/sample-data.json" assert { type: "json" };

const getProperties = () => {
  let properties = propertiesData.properties;

  // if(pricePerNight){
  //   properties = properties.filter(property => property.pricePerNight === pricePerNight)
  // }


  // if(location !== undefined){
  //   properties = properties.filter(property => property.location === JSON.parse(location))
  // }
  
  return properties;
}

export default getProperties;
