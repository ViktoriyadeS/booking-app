import propertiesData from '../../data/sample-data.json' assert {type: "json"};
import { v4 as uuid } from 'uuid';


const createProperty = (
    hostId,
    title,
    description,
    location,
    pricePerNight,
    bedroomCount,
    bathroomCount,
    maxGuestCount,
    rating) => {
        //throw new Error('Not implemented!')
        const newProperty = {
            id: uuid(),
            hostId,
            title,
            description,
            location,
            pricePerNight,
            bedroomCount,
            bathroomCount,
            maxGuestCount,
            rating
        }
        propertiesData.properties.push(newProperty)
        return newProperty;
    }

    export default createProperty;