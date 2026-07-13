import express from "express"
import ticketsController from "../controllers/ticketsController.js"
import {validateAuthCookie} from "../middlewares/AuthMiddleware.js"
const router = express.Router();

router.route("/")
.get(validateAuthCookie(["admin"]), ticketsController.getTickets)
.post(validateAuthCookie(["client"], ticketsController.insertTickets))

router.route("/:id")
.put(ticketsController.updateTicket)
.delete(validateAuthCookie(["admin"]), ticketsController.deleteTicket)

export default router;