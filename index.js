import express from "express";
import propertiesRouter from "./routs/properties.js";
import loginrouter from "./routs/login.js";
import log from "./middleware/logMiddleware.js";
import "dotenv/config";
import * as Sentry from "@sentry/node";


const app = express();

// ---- Initialize Sentry ----
Sentry.init({
  dsn: "https://b8659a4e8e6484619f8a34ba84e0da0b@o4509954810642432.ingest.de.sentry.io/4509954872115280", //process.env.SENTRY_DSN,
  release: "bookingapp@1.0.0", // required
  integrations: [
    Sentry.httpIntegration({ tracing: true }),   // traces GET/POST/etc. at HTTP level
    Sentry.expressIntegration({ app }),          // traces Express routes
  ],
  tracesSampleRate: 1.0, // 100% sampling; lower in production (e.g. 0.2)
  debug: true,
});


app.use(express.json());
app.use(log);
// ---- Sentry request handler ----
// This creates a transaction for every incoming request
//app.use(Sentry.expressRequestMiddleware());

// ---- Your middleware and routes ----
app.use("/properties", propertiesRouter);
app.use("/login", loginrouter);
// ---- Intentional Sentry error route ----
app.get("/debug-sentry", (req, res) => {
  throw new Error("My first Sentry error!");
});
/// ---- Sentry error handler ----
//app.use(Sentry.expressErrorHandler());
app.use((err, req, res, next) => {
  let eventId;
  Sentry.withScope((scope) => {
    scope.addEventProcessor((event) => {
      eventId = event.event_id;
      return event;
    })})
  // Capture the exception manually
  Sentry.captureException(err);

  // Optional: return Sentry event ID for debugging
  res.status(500).send(`Error ID: ${err.eventId || "unknown"}`);
});

app.get("/", (req, res) => {
  res.send("Hello world!");
});
// ---- Start the server ----
app.listen(3000, () => {
  console.log("server is listening on port 3000");
});
