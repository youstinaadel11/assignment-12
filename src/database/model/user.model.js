import joi from 'joi'
import moongose, { model, Schema } from 'mongoose'


const userschema= new Schema({
name:{
    type:String,
    required:false
},
email:{
     type:String,
    required:true,
    unique:true
},phone:{
type:String
},
password:{
     type:String,
    required:false
},
coverimages:{
    type:String
},
profilepicture:{
    type:String
},
uniqueaccname:{
     type:String,
    required:false,
    unique:true
},
role:{
    type:Number,
    default:0
},
isverified:{
    type:Boolean,
    default:false,
},
// otp:{
//     type:String
// }
})

const usermodel= model('users',userschema)
export default usermodel