import propertiesData from '../../data/sample-data.json' assert {type: "json"};
import NotFoundError from '../../errors/notFoundError.js';

const updatePropertyById = (id, hostId,title,description,location,pricePerNight,bedroomCount,bathroomCount,maxGuestCount,rating) =>{
    const property = propertiesData.properties.find(property => property.id === id);

    if(!property){
        throw new NotFoundError('properties', id)//Error(`property with id ${id} was not found`);
    }
    property.hostId = hostId ?? property.hostId
    property.title = title ?? property.title
    property.description = description ?? property.description
    property.location = location ?? property.location
    property.pricePerNight = pricePerNight ?? property.pricePerNight
    property.bedroomCount = bedroomCount ?? property.bedroomCount
    property.bathroomCount = bathroomCount ?? property.bathroomCount
    property.maxGuestCount = maxGuestCount ?? property.maxGuestCount
    property.rating = rating ?? property.rating

    return property
}

export default updatePropertyById;