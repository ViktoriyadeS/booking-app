import express from "express";
import log from "./middleware/logMiddleware.js";
import "dotenv/config";
import * as Sentry from "@sentry/node";
import usersRouter from "./routs/users.js";
import propertiesRouter from "./routs/properties.js";
import loginrouter from "./routs/login.js";

const app = express();

// ---- Initialize Sentry ----
Sentry.init({
  dsn: process.env.SENTRY_DSN,
  release: "bookingapp@1.0.0", // required
  integrations: [
    Sentry.httpIntegration({ tracing: true }),   // traces GET/POST/etc. at HTTP level
    Sentry.expressIntegration({ app }),          // traces Express routes
  ],
  tracesSampleRate: 1.0, // 100% sampling; lower in production (e.g. 0.2)
  debug: false,
});

app.use(express.json());
//app.use(log);

// ---- Middleware and routes ----
app.use("/properties", propertiesRouter);
app.use("/login", loginrouter);
app.use("/users", usersRouter);

// ---- Intentional Sentry error route ----
app.get("/debug-sentry", (req, res) => {
  throw new Error("My first Sentry error!");
});
/// ---- Sentry error handler, must be last ----
// app.use((err, req, res, next) => {
//   let eventId;
//   Sentry.withScope((scope) => {
//     scope.addEventProcessor((event) => {
//       eventId = event.event_id;
//       return event;
//     })})
//   Sentry.captureException(err);
//   // Return Sentry event ID for debugging
//   res.status(500).send(`Error ID: ${err.eventId || "unknown"}`);
// });


// ---- Start the server ----
app.listen(3000, () => {
  console.log("server is listening on port 3000");
});
