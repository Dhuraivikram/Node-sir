
const UserModel = require("../model/user.model");



// POST OR CREATE

const userCreateController = async(req, res) =>{

try{
 const userData = req.body;
    const storeData = new UserModel(userData);
    await storeData.save();

    res.status(201).send("User Data created successfully");

}catch(error){

    res.status(500).send("Error when creating user")
} 
};



// GET

const showusercontrol= async (req,res)=>{
try{
    const showuser =await UserModel.find();

    // const showuser =await UserModel.findOne({email:"dsv.vikram9786@gmail.com"});


    // const id =req.params.id;
    // console.log("dsta",req.params)
    // const showuser=await UserModel.findById(id);

res.status(200).send({data:showuser})
}catch(erroe){
    res.status(500).send("error get user")
}
}



// UPDATE

const updateusercontrol= async(req,res)=>{
try{
    const id = req.params.id;
    const {customerName}=req.body
    const updateuser=await UserModel.findByIdAndUpdate(id,{customerName:customerName},{new:true})
    res.status(200).send({data:updateuser})

}catch(error){
    res.status(500).send("error updeate user")
}
}



// const updateusercontrol= async(req,res)=>{
// try{
    
//     const {customerName,phone}=req.body
//     const updateuser= await UserModel.findOneAndUpdate({phone:phone},{customerName:customerName},{new:true})
//     res.status(200).send({data:updateuser})

// }catch(error){
//     res.status(500).send("error updeate user")
// }
// }



// const deleteusercontrol= async(req,res)=>{
// try{
    
//     const {phone} = req.body;
//     const deleteuser = await UserModel.findOneAndDelete({phone:phone})  
//     res.status(200).send("data delete")

// }catch(erroe){
//     res.status(500).send("error delete user")
// }
// }


const deleteusercontrol= async(req,res)=>{
try{
    const  id = req.params.id

    const deleteuser = await UserModel.findByIdAndDelete(id)  
    res.status(200).send("data delete")
}catch(erroe){
    res.status(500).send("error delete user")
}
}





module.exports = {
    userCreateController,
    showusercontrol,
    updateusercontrol,
    deleteusercontrol
}