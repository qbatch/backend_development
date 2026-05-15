const mongoose = require('mongoose');

const userEnquirySchema = mongoose.Schema({
  name:{
    type:String,
    required: true,
  },
  email:{
    type:String,
    required: true,
    unique:true
  },
  phone:{
    type:String,
    required: true,
  },
  message:{
    type:String,
    required: true,
  }
})

let enquiryModal = mongoose.model('enquiry', userEnquirySchema)
module.exports = enquiryModal;
