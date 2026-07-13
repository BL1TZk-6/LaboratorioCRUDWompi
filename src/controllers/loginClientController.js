import clientModel from "../models/clients.js"
import bcrypt from "bcryptjs";
import jsonwebtoken from "jsonwebtoken";
import { config } from "../../config.js"

const loginclientController = {}

loginclientController.login = async (req, res) =>{
    const { email, password }  = req.body; 

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailRegex.test(email)){
        return res.status(400).json({message: "Correo Invalido"});
    }

    try{
        const clientFound = await clientModel.findOne ({ email });

        if (!clientFound){
            return res.status(400).json({message: "client not found"})
        }

        if(clientFound.timeOut && clientFound.timeOut > Date.now()){
            return res.status(403).json({message: "Cuenta Bloqueada"})
        }

        const isMatch = await bcrypt.compare (password, clientFound.password)
        
        if (!isMatch) {
            clientFound.loginAttempts = (clientFound.loginAttempts || 0) + 1;

            if (clientFound.loginAttempts >= 5){
                clientFound.timeOut = Date.now() + 5 * 60 * 1000;
                clientFound.loginAttempts = 0;

                await clientFound.save();
                return res.status(403).json({message: "Cuenta bloqueada por multiples intentos"})
            }

            await clientFound.save();
            return res.status(403).json({message: "Invalid password"})
        }
        clientFound.loginAttempts = 0;
        clientFound.timeOut = null;
        await clientFound.save();

        const token = jsonwebtoken.sign(
            { id: clientFound._id, userType: "client" },
            config.JWT.secret,
            { expiresIn: "30d"}
        );

        res.cookie("authCookie", token)
        return res.status(200).json({message: "Login exitoso!"})
    } catch (error) {
        console.log ("error" + error);
        return res.status(500).json({message: "Internal Server Error"})
    }
};

export default loginclientController;