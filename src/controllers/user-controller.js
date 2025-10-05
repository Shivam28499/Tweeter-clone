const UserService = require('../services/user-service.js');

const userService =  new UserService();

const signUp = async (req,res) => {
    
    try{
        const data = req.body;
        const response = await userService.signup(data);
        return res.status(201).json({
            success:true,
            message: "Successfully created a user",
            data: response,
            error: {}
        });
    }catch(error){
        return res.status(500).json({
            success: false,
            message: "Error Encountered",
            data:{},
            error: error
        });
    }
}

const signIn = async (req,res) => {
    
    try{
        const data = req.body;
        const response = await userService.signIn(data);
        return res.status(201).json({
            success:true,
            message: "Successfully signIn a user",
            data: response,
            error: {}
        });
    }catch(error){
        return res.status(500).json({
            success: false,
            message: "Error Encountered",
            data:{},
            error: error
        });
    }
}

// const getTweet = async (req,res) => {
//     try{
//         const id = req.params.id;
//         const response = await tweetService.getTweet(id);
//         return res.status(201).json({
//             success:true,
//             message: "Successfully fetch a tweet",
//             data: response,
//             error: {}
//         });
//     }catch(error){
//         return res.status(500).json({
//             success: false,
//             message: "Error Encountered",
//             data:{},
//             error: error
//         });
//     }
// }

module.exports = {
    signUp,
    signIn
    //getTweet
}