import ticketsModel from "../models/tickets.js"

const ticketsController = {};

ticketsController.getTickets = async (req, res) => {
    const tickets = await ticketsModel.find();
    res.json(tickets);
};

ticketsController.insertTickets = async (req, res) => {
    const {
        customerId,
        quantity,
        total,
        paymentStatus,
        transactionId
    } = req.body; 

    const newTicket = new ticketsModel({
        customerId,
        quantity,
        total,
        paymentStatus,
        transactionId 
    });
    await newTicket.save()

    res.json({message: "Ticket Saved"});
};

ticketsController.updateTicket = async (req, res) => {
    const {
        customerId,
        quantity,
        total,
        paymentStatus,
        transactionId 
    } = req.body;
    await ticketsModel.findByIdAndUpdate(req.params.id, {
        customerId,
        quantity,
        total,
        paymentStatus,
        transactionId
    }, {new: true},
    );
    res.json({message: "Ticket Updated"});
};

ticketsController.deleteTicket = async (req, res) => {
    await ticketsModel.findByIdAndDelete (req.params.id);
    res.json({message: "Ticket Deleted"})
};

export default ticketsController;