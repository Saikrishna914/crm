const userService = require("../services/user.service");

const getAllUsers = async(req, res) =>{
   try{
        let response = await userService.getAllUsers();
        return res.status(200).send({
            result: response
        })
    }catch(err){
        return res.status(500).send({
            result: err
        })
    }
}

const getUserByEmail = async(req, res) =>{
    try{
         let response = await userService.getUserByEmail(req.params);
         return res.status(200).send({
             result: response
         })
     }catch(err){
         return res.status(500).send({
             result: err
         })
     }
 }

 const getUserByUserId = async(req, res) =>{
    try{
         let response = await userService.getUserByUserId(req.params);
         return res.status(200).send({
             result: response
         })
     }catch(err){
         return res.status(500).send({
             result: err
         })
     }
 }

 const updateUserType = async(req, res) =>{
    try{
        let response = await userService.updateUserType(req.body);
        if(response.error){
            return res.status(401).send({
                result: response.error
            })
        }else{
            return res.status(200).send({
                result: response
            })
        }   
    }catch(err){
        return res.status(500).send({
            result: err
        })
    }
 }

  const updateUser = async(req, res) =>{
    try{
        let response = await userService.updateUser(req.body);
        if(response.error){
            return res.status(401).send({
                result: response.error
            })
        }else{
            return res.status(200).send({
                result: response
            })
        }   
    }catch(err){
        return res.status(500).send({
            result: err
        })
    }
 }

module.exports = {getAllUsers, getUserByEmail, getUserByUserId, updateUserType, updateUser};