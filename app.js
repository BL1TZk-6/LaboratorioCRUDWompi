import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

import loginAdminRoutes from "./src/routes/loginAdmin.js"
import loginClientRoutes from "./src/routes/loginClient.js"
import registerAdminRoutes from "./src/routes/registerAdmin.js"
import registerClienRoutes from "./src/routes/registerClient.js"
import logoutRoutes from "./src/routes/logout.js"
import ticketsRoutes from "./src/routes/tickets.js"
import wompiRoutes from "./src/routes/wompi.js"

const app = express(); 

app.use(
    cors({
        origin: ["http://localhost:5173","http://localhost:5174"],
        credentials: true,
    }),
);

app.use(cookieParser());
app.use(express.json());

app.use("/api/loginAdmin", loginAdminRoutes);
app.use("/api/loginClient", loginClientRoutes);
app.use("/api/registerAdmin", registerAdminRoutes);
app.use("/api/registerClient", registerClienRoutes);
app.use("/api/logout", logoutRoutes);
app.use("/api/tickets", ticketsRoutes);
app.use("/api/wompi", wompiRoutes);

export default app;