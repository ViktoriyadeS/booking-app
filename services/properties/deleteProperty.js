import propertiesData from '../../data/sample-data.json' assert { type: "json"}
import NotFoundError from '../../errors/notFoundError.js';

const deleteProperty = (id) => {
    const index = propertiesData.properties.findIndex((property) => property.id === id);

    if(index === -1){
        throw new NotFoundError('property', id);
    }
    propertiesData.properties.splice(index, 1)
    return id;
}

export default deleteProperty;