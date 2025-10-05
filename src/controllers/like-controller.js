const LikeService = require('../services/like-service.js');

const likeService =  new LikeService();

const toggleLike = async (req,res) => {
    
    try{
        const data = req.body;
        const response = await likeService.toggleLike(data);
        return res.status(201).json({
            success:true,
            message: "Successfully toggle a  like ",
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



module.exports = {
    toggleLike
}