import propertiesData from "../../data/sample-data.json" assert { type: "json"};
import NotFoundError from "../../errors/notFoundError.js";

const getPropertyById = (id) => {
    const foundProperty = propertiesData.properties.find(property => property.id === id);

    if (foundProperty === undefined){
        throw new NotFoundError('property', id)
    } else {
        return foundProperty
    }
}
  
  
export default getPropertyById;