import adminModel from "../models/admins.js"

const adminController = {};

adminController.getAdmin = async (req, res) => {
    try {
        const admins = await adminModel.find();
        return res.status(200).json(admins);
    } catch (error) {
        console.log ("error" + error);
        return res.status(500).json({message: "Internal Server Error"})
    }
};

adminController.updateAdmin = async (req, res) => {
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

        const adminUpdated = await adminModel.findByIdAndUpdate(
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

        if(!adminUpdated){
        return res.status(404).json({message: "Admin not found"})
        }
        return res.status(200).json({message:"Admin updated"})
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal Server Error"})
    }
};

adminController.deleteAdmin = async (req, res) => {
    try {
        const deleteAdmin = await adminModel.findByIdAndDelete(req.params.id);

        if(!deleteAdmin){
            return res.status(404).json({message: "Admin not found"})
        }
        return res.status(200).json({message: "Admin deleted"})
    } catch (error) {
        console.log ("error" + error)
        return res.status(500).json({message: "Internal Server Error"})
    }
};

export default adminController;
