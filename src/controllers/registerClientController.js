import nodemailer from "nodemailer";
import crypto from "crypto";
import jsonwebtoken from "jsonwebtoken";
import bcryptjs from "bcryptjs";
import { config } from "../../config.js";
import clientModel from "../models/clients.js";

const registerclientController = {};

registerclientController.register = async (req, res) => {
    const {
        name,
        email,
        password,
        isVerified
    } = req.body

    try {
        const exitsclient = await clientModel.findOne ({ email });
        if (exitsclient) {
            return res.status(400).json({message: "client already exits"});
        }
        const passwordHashed = await bcryptjs.hash (password, 10);

        const randomNumber = crypto.randomBytes(3).toString("hex")

        const token = jsonwebtoken.sign(
            {
                randomNumber,
                name,
                email,
                password: passwordHashed,
                isVerified,
            },
            config.JWT.secret,
            { expiresIn: "15m" }
        );
        res.cookie("cuki", token, {
            maxAge: 15 * 60 * 1000
        })

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: config.email.user_email,
                pass: config.email.user_password
            }
        })
        const mailOptions = {
            from: config.email.user_email,
            to: email,
            subject: "Verificación de cuenta",
            text: "Para verificar tu cuenta utiliza este código: " + randomNumber + " expira en 15 minutos"
        }

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log("error" + error)
                return res.status(500).json({message: "Error sending email"})
            }
            return res.status(200).json({message: "Email Sent!"})
        })
    } catch (error) {
            console.log("error" + error)
            return res.status(500).json({message: "Internal Server Error"})
        }
    }

    registerclientController.verifyCode = async (req, res) =>{
        try {
            const { verificationCodeRequest } = req.body
            const token = req.cookies.cuki
            const decoded = jsonwebtoken.verify(token, config.JWT.secret);

            const {
                randomNumber: storedCode,
                name,
                email,
                password,
                isVerified 
            } = decoded;

            if (verificationCodeRequest !== storedCode){
                return res.status (400).json({message: "Invalid Code!"})
            }
            const newclient = new clientModel({
                name,
                email,
                password,
                isVerified: true
            });
            
            await newclient.save();
            res.clearCookie("cuki")
            return res.status(200).json({message: "client Registered"})
        } catch (error) {
            console.log("error" + error)
            return res.status(500).json({message: "Internal Server Error"})
        }
    };

    export default registerclientController;