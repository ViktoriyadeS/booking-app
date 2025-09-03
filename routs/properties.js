import express from 'express';
import getProperties from "../services/properties/getProperties.js";
import getPropertyById from "../services/properties/getPropertyById.js";
import createProperty from "../services/properties/createProperty.js";
import updatePropertyById from "../services/properties/updateProperty.js";
import deleteProperty from "../services/properties/deleteProperty.js";
import checkJwt from "../middleware/advancedAuth.js";
import notFoundErrorHandler from '../middleware/notFoundErrorHandler.js';

const propertiesRouter = express.Router()

//propertiesRouter.use('/:id', checkHeader)

//properties routs
propertiesRouter.get('/', (req,res)=>{
    try{
        // const {pricePerNight, location} = req.query
        // const properties = getProperties(pricePerNight, location)
        const properties = getProperties()
        res.status(200).json(properties)
    } catch(error) {
        console.error(error)
        res.status(500).send('something went wrong while getting properties')

    }
})

propertiesRouter.get('/:id', (req,res)=>{
   
        const {id} = req.params
        const property = getPropertyById(id)
        res.status(200).json(property)
}, notFoundErrorHandler)

propertiesRouter.post('/', checkJwt,(req,res)=>{
    try{
        const {
            hostId,
            title,
            description,
            location,
            pricePerNight,
            bedroomCount,
            bathroomCount,
            maxGuestCount,
            rating} = req.body;
        
        const newProperty = createProperty(hostId,
            title,
            description,
            location,
            pricePerNight,
            bedroomCount,
            bathroomCount,
            maxGuestCount,
            rating);

        res.status(201).json(newProperty);
    } catch(error){
        console.error(error)
        res.status(500).send('something went wrong while creating new property')
    }
})

propertiesRouter.put('/:id', checkJwt, (req,res)=>{
        const {id} = req.params
        const {
            hostId,
            title,
            description,
            location,
            pricePerNight,
            bedroomCount,
            bathroomCount,
            maxGuestCount,
            rating} = req.body;
        
        const updatedProperty = updatePropertyById(id,hostId,
            title,
            description,
            location,
            pricePerNight,
            bedroomCount,
            bathroomCount,
            maxGuestCount,
            rating
        ) 
        res.status(200).json(updatedProperty)
}, notFoundErrorHandler)

propertiesRouter.delete('/:id', checkJwt, (req, res)=>{
        const {id} = req.params;
        const deletePropertyId = deleteProperty(id);
            res.status(200).json({
                message: `Property with id ${id} was succesfully deleted`
            })
}, notFoundErrorHandler)

export default propertiesRouter;