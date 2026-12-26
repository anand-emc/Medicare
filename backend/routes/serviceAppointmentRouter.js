import express from "express";
import { clerkMiddleware, requireAuth } from "@clerk/express";

import {
  cancelServiceAppointment,
  confirmServicePayment,
  createServiceAppointment,
  getServiceAppointmentById,
  getServiceAppointmentByPatients,
  getServiceAppointments,
  getServiceAppointmentStats,
  updateServiceAppointment,
} from "../controllers/serviceAppointmentController.js";

const serverAppointmentRouter = express.Router();

serverAppointmentRouter.get("/", getServiceAppointments);
serverAppointmentRouter.get("/confirm", confirmServicePayment);
serverAppointmentRouter.get("/stats/summary", getServiceAppointmentStats);

serverAppointmentRouter.post(
  "/",
  clerkMiddleware(),
  requireAuth(),
  createServiceAppointment,
);

serverAppointmentRouter.get(
  "/me",
  clerkMiddleware(),
  requireAuth(),
  getServiceAppointmentByPatients,
);
serverAppointmentRouter.get("/:id", getServiceAppointmentById);
serverAppointmentRouter.put("/:id", updateServiceAppointment);
serverAppointmentRouter.post("/:id/cancel", cancelServiceAppointment);

export default serverAppointmentRouter;
