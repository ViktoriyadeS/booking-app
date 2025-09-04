import express from "express";
import checkJwt from "../middleware/advancedAuth.js";
import pkg from "@prisma/client";

const { PrismaClient } = pkg;
const prisma = new PrismaClient();

const propertiesRouter = express.Router();

// CREATE a property
propertiesRouter.post("/", checkJwt, async (req, res) => {
  try {
    const property = await prisma.property.create({
      data: req.body,
    });
    res.status(201).json(property);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error creating property" });
  }
});

// GET all properties
propertiesRouter.get("/", async (req, res) => {
  try {
    const properties = await prisma.property.findMany();
    res.status(200).json(properties);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong while fetching properties" });
  }
});

// GET property by ID
propertiesRouter.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const property = await prisma.property.findUnique({
      where: { id },
      include: { bookings: true, reviews: true, host: true },
    });

    if (!property) {
      return res.status(404).json({ error: `Property with id ${id} not found` });
    }

    res.status(200).json(property);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error fetching property" });
  }
});

// UPDATE property
propertiesRouter.put("/:id", checkJwt, async (req, res) => {
  try {
    const { id } = req.params;
    const {
      hostId,
      title,
      description,
      location,
      pricePerNight,
      bedroomCount,
      bathroomCount,
      maxGuestCount,
      rating,
    } = req.body;

    // Check if host exists
    const host = await prisma.user.findUnique({ where: { id: hostId } });
    if (!host) {
      return res.status(404).json({ error: `Host with id ${hostId} not found` });
    }

    // Check if property exists
    const property = await prisma.property.findUnique({ where: { id } });
    if (!property) {
      return res.status(404).json({ error: `Property with id ${id} not found` });
    }

    const updatedProperty = await prisma.property.update({
      where: { id },
      data: {
        hostId,
        title,
        description,
        location,
        pricePerNight,
        bedroomCount,
        bathroomCount,
        maxGuestCount,
        rating,
      },
    });

    res.status(200).json(updatedProperty);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error updating property" });
  }
});

// DELETE property
propertiesRouter.delete("/:id", checkJwt, async (req, res) => {
  try {
    const { id } = req.params;

    // Check if property exists
    const property = await prisma.property.findUnique({ where: { id } });
    if (!property) {
      return res.status(404).json({ error: `Property with id ${id} not found` });
    }

    await prisma.property.delete({ where: { id } });

    res.status(200).json({ message: `Property with id ${id} deleted successfully` });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error deleting property" });
  }
});

export default propertiesRouter;