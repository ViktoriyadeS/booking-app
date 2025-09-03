import { auth } from 'express-oauth2-jwt-bearer';

const checkJwt = auth({
  audience: 'https://booking-app-api', 
  issuerBaseURL: `https://dev-81vfheszme3125yd.eu.auth0.com/`,
});

export default checkJwt;
