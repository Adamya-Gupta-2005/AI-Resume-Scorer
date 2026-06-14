const userModel = require('../models/userModel');


exports.register = async (req,res) => {
    try {
        const {name,email,photoUrl} = req.body;
        const userExist = await userModel.findOne({email:email});
        if(!userExist){
        let newUser = new userModel({name,email,photoUrl});
        await newUser.save();
        return res.status(200).json({
            message: "User Registered Successfully",
            user: newUser
        })
        }
        return res.status(200).json({
            message: "Welcome back",
            user: userExist
        })
    } catch (error) {
        console.log(err);
        res.status(500).json({error: 'Server error', message: err.message});
    }
}