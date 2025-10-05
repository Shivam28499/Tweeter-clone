const UserRepository = require('../repository/user-repository.js');

class UserService {
    constructor(){
        this.userRepository = new UserRepository();
    }

async signup(data){
    try{
        const user = await this.userRepository.create(data);
        return user;
    }catch(error) {
        throw error;
    }
}

async signIn(data){
    // get the email
    //compare password
    // say user authenticate
    try{
        const email = data.email;
        const currentPassword = data.password;
        const user = await this.userRepository.findBy({email:email});
        console.log(user);
        if(!user){
            throw {
                message: 'No user found'
            }
        }

        if(!user.comparePassword(currentPassword)){
            throw {
                message: "Incorrect password"
            }
        }
        console.log("User Successfully Signed in");
        const token = user.genJWT();
        return token;
    }catch(error) {
        throw error;
    }
} 

}

module.exports = UserService;