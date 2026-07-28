const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model")
const  emailservice = require('../services/email.service');
const tokenBlackListModel = require("../models/blackList.model")



// post  /api/auth/register//

async function userregisterController(req,res) {
      const {email , name  , password } = req.body ;
       
      const isExits  = await userModel.findOne({
        email:email
      })

      if(isExits){
        return res.status(200).json({
            message:"email is already registered",
            status:"failed"
        })
      }


      const user = await userModel.create({
        email ,  password , name 
      })

      const token = jwt.sign({userId:user._id},process.env.JWT_SECRETS,{expiresIn:"3d"})


      res.cookie("token",token)

      res.status(201).json({
        user:{
            _id:user._id,
            email:user.email,
            name :user.name
        },
        token   
      })


      await emailservice.sendRegistrationEmail(user.email, user.name)
}

//post /api/auth/loginuser//
async function userloginController (req,res){
      const {email  , password } = req.body ;

        
      const user = await userModel.findOne({email}).select("+password")

      if(!user){
        return res.status(200).json({
            message:"email or passswrod is invalid"  
        })
      }


      const isValidpassword = await user.comparePassword(password)


      if(!isValidpassword) {
         return res.status(200).json({
            message:"email or passswrod is invalid"  
        })
      }

      const token = jwt.sign({userId:user._id },process.env.JWT_SECRETS,{expiresIn:"3d"})


      res.cookie("token" ,token)


       res.status(201).json({
        user:{
            _id:user._id,
            email:user.email,
            name :user.name
        },
        token    
      })

    

}



// POST /api/auth/register-system
async function createSystemUserController(req, res) {
    const { email, name, password } = req.body;

    const isExists = await userModel.findOne({ email });

    if (isExists) {
        return res.status(400).json({
            message: "Email is already registered",
            status: "failed"
        });
    }

    const user = await userModel.create({
        email,
        password,
        name,
        systemUser: true
    });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRETS, { expiresIn: "3d" });

    res.status(201).json({
        user: {
            _id: user._id,
            email: user.email,
            name: user.name,
            systemUser: true
        },
        token
    });
}



//logout controller //
// /api/auth/logout
async function userLogoutController(req , res ){
      const token  = req.cookies.token || req.headers.authorization?.split(" ") [ 1  ]
      if(!token){
        return res.status(200).json({
              message:"User logged out successfully"
        })
      }


      await tokenBlackListModel.create({
        token:token
      })

            res.clearCookie("token");


      res.status(200).json({
        message:"User Logout Successfully"
      })
}


module.exports = { userregisterController, userloginController, createSystemUserController ,userLogoutController};
