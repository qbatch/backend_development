const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const cors = require("cors");


const app = express();
app.use(cors());
const enquiryModal = require('./enqiuryScheema');

app.use(express.json());

app.post('/api/add-enquiry', (req, res) => {
const {name, email, phone, message} = req.body;
 const enquiryModalInstance = new enquiryModal({name, email, phone, message});
 enquiryModalInstance.save().then(() => {
  res.send({status: "success", message: "Enquiry submitted successfully"})
 }).catch((err) => {
  console.log(err);
  res.send({status: "error", message: "Error submitting enquiry"}, err);
 })
})

app.get('/api/get-enquiries', async (req, res) => {
  try {
    const enquiries = await enquiryModal.find();
    res.send(enquiries);
  } catch (error) {
    console.log(error);
    res.status(500).send({status: "error", message: "Error fetching enquiries"});
  }
})

app.delete('/api/delete-enquiry/:id', async (req, res) => {
try {
  const enquiry = await enquiryModal.findByIdAndDelete(req.params.id);
  res.send({status: "success", message: "Enquiry deleted successfully", enquiry});
} catch (error) {
    console.log(error);
    res.status(500).send({status: "error", message: "Error deleting enquiry"});
}
});

app.patch('/api/update-enquiry/:id', async (req, res) => {
    try {
        const enquiry = await enquiryModal.findByIdAndUpdate(req.params.id, req.body);
        res.send({status: "success", message: "Enquiry updated successfully", enquiry});
    } catch (error) {
        console.log(error);
        res.status(500).send({status: "error", message: "Error updating enquiry"});
    }
});

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log('MongoDB connected successfully');

    app.listen(process.env.PortNumber, () => {
      console.log('App is running');
    });
  })
  .catch((err) => {
    console.log('Database connection error:', err);
  });
