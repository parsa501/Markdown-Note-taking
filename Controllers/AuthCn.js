import User from "./../Models/UserMd.js";
import bcryptjs from "bcryptjs";
import jwt from 'jsonwebtoken'
import { catchAsync,HandleERROR } from "vanta-api";
export const login = catchAsync(async (req, res, next) => {
    const { username = null, password = null } = req.body;
    const user = await User.findOne({ username });
    if (!user) {
      return next(new HandleERROR('User not found', 404))
    }
    const confirmPass = bcryptjs.compareSync(password, user.password);
    if (!confirmPass) {
      return next(new HandleERROR('Invalid username or password', 401))
    }
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET
    );
    return res.status(200).json({
        success:true,
        message:'Login successful',
        data:{
            token,
            user:{
                id:user._id,
                username:user.username,
                role:user.role
            }
        }
    })
});

export const register=catchAsync(async (req,res,next) => {
    const { username = null, password = null } = req.body;
    const hashPassword=bcryptjs.hashSync(password, 10)
    await User.create({ username, password: hashPassword })
    return res.status(201).json({
        success:true,
        message:'User registered successfully',
    })
})