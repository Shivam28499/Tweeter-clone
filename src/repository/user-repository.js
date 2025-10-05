const CrudRepositoy = require('./crud-repository.js');
const User = require('../models/user.js');
class UserRepository extends CrudRepositoy {
    constructor(){
        super(User);
    }
    async findBy(data){
        try{
            const response = await User.findOne(data);
            return response;
        }catch(error){
            throw error;
        }
    }
}

module.exports = UserRepository;