import clientModel from "../models/clients.js"

const clientController = {};

clientController.getClient = async (req, res) => {
    try {
        const clients = await clientModel.find();
        return res.status(200).json(clients);
    } catch (error) {
        console.log ("error" + error);
        return res.status(500).json({message: "Internal Server Error"})
    }
};

clientController.updateClient = async (req, res) => {
    try {
        let {
            name,
            email,
            password,
            isVerified,
            loginAttempts,
            timeOut
        } = req.body

        if (!name || !email || !password){
            return res.status(400).json({message: "Fields Required"})
        }

        const clientUpdated = await clientModel.findByIdAndUpdate(
        req.params.id,
        {
            name,
            email,
            password,
            isVerified,
            loginAttempts,
            timeOut
        },
        { new: true },
        );

        if(!clientUpdated){
        return res.status(404).json({message: "client not found"})
        }
        return res.status(200).json({message:"client updated"})
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal Server Error"})
    }
};

clientController.deleteClient = async (req, res) => {
    try {
        const deleteclient = await clientModel.findByIdAndDelete(req.params.id);

        if(!deleteclient){
            return res.status(404).json({message: "client not found"})
        }
        return res.status(200).json({message: "client deleted"})
    } catch (error) {
        console.log ("error" + error)
        return res.status(500).json({message: "Internal Server Error"})
    }
};

export default clientController;
