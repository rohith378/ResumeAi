import bcrypt from "bcrypt";
import User from "../models/User.js";
import jwt from 'jsonwebtoken';
import Resume from "../models/Resume.js";
import crypto from 'crypto';
import nodemailer from 'nodemailer';

const generateToken = (userId)=>{
    const token = jwt.sign({userId}, process.env.JWT_SECRET, {expiresIn: '7d'})
    return token;
}


//contoller for user registration
//POST: /api/users/register
export const registerUser = async (req, res) => {
      try {
         const {name, email, password} = req.body;

         //check if required fields are present
         if(!name || !email || !password){
            return res.status(400).json({message: 'Missing required fields'})
         }

         //check if user already exists
         const user = await User.findOne({email})
         if(user){
            return res.status(400).json({message: 'User already exists'})
         }

         //Create new user
         const hashedpassword = await bcrypt.hash(password, 10)
         const newUser = await User.create({
            name, email, password: hashedpassword
         })

         //return succes mesaage
         const token = generateToken(newUser._id) 
        newUser.password = undefined;

        return res.status(201).json({message: 'User created successfully', token, user: newUser})

      } catch (error) {
       return res.status(400).json({message: error.message})
      }
}

//contoller for user Login
//POST: /api/users/login
export const loginUser = async (req, res) => {
      try {
         const {email, password} = req.body;

       

         //check if user  exists
         const user = await User.findOne({email})
         if(!user){
            return res.status(400).json({message: 'Invalid email'})
         }
         //check if password is correct
         const isMatch = await bcrypt.compare(password, user.password)
         if (!isMatch) {
            return res.status(400).json({message:'Invalid password'})
         }
         //return success message
         const token = generateToken(user._id) 
        user.password = undefined;

        return res.status(201).json({message: 'Login successfully', token, user})

      } catch (error) {
       return res.status(400).json({message: error.message})
      }
}

//controller for getting user by id
//GET: /api/users/data
export const getUserById = async (req, res) => {
      try {
        const userId = req.userId;
        
        // check if user exists
        const user = await User.findById(userId)
        if (!user) {
            return res.status(404).json({message: "User not found"})
        }
        // return user
        user.password = undefined;
        return res.status(200).json({user})
        

      } catch (error) {
       return res.status(400).json({message: error.message})
      }
}

//controller for getting user resumes
//GET: /api/users/resumes

export const getUserResumes = async(req, res)=>{
   try {
      const userId = req.userId;

      //return user resumes
      const resumes = await Resume.find({userId})
      return res.status(200).json({resumes})
   } catch (error) {
      return res.status(400).json({message: error.message})
   }
}


// Forgot Password
// POST: /api/users/forgot-password
export const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            // don't reveal if email exists or not
            return res.status(200).json({ message: 'If that email exists, a reset link has been sent.' });
        }

        // generate reset token
        const resetToken = crypto.randomBytes(32).toString('hex');
        const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');

        // save to user
        user.resetPasswordToken = hashedToken;
        user.resetPasswordExpires = Date.now() + 15 * 60 * 1000; // 15 minutes
        await user.save();

        // send email
        const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        await transporter.sendMail({
            from: `"Resume Builder" <${process.env.EMAIL_USER}>`,
            to: user.email,
            subject: 'Password Reset Request',
            html: `
                <div style="font-family: sans-serif; max-width: 480px; margin: auto;">
                    <h2 style="color: #1d4ed8;">Reset your password</h2>
                    <p>Hi ${user.name},</p>
                    <p>Click the button below to reset your password. This link expires in <strong>15 minutes</strong>.</p>
                    <a href="${resetUrl}" style="display:inline-block; margin: 16px 0; padding: 12px 24px; background: #2563eb; color: white; border-radius: 8px; text-decoration: none; font-weight: 600;">
                        Reset Password
                    </a>
                    <p style="color: #6b7280; font-size: 13px;">If you didn't request this, ignore this email.</p>
                </div>
            `,
        });

        return res.status(200).json({ message: 'If that email exists, a reset link has been sent.' });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// Reset Password
// POST: /api/users/reset-password/:token
export const resetPassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { password } = req.body;

        // hash the token to compare with DB
        const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

        // find user with valid token
        const user = await User.findOne({
            resetPasswordToken: hashedToken,
            resetPasswordExpires: { $gt: Date.now() },
        });

        if (!user) {
            return res.status(400).json({ message: 'Reset link is invalid or has expired.' });
        }

        // update password
        user.password = await bcrypt.hash(password, 10);
        user.resetPasswordToken = undefined;
        user.resetPasswordExpires = undefined;
        await user.save();

        return res.status(200).json({ message: 'Password reset successful. You can now log in.' });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};