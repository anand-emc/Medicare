import jwt from 'jsonwebtoken';
import Doctor from '../moduls/Doctor.js';

const JWT_SECRET = process.env.JWT_SECRET;

export default async function doctorAuth(req,res, next) {
    const authHeader = req.headers.authorization;

    //check token
    if(!authHeader || !authHeader.startsWith("Bearer")){
        return res.status(401).json({success:false,
            message:"Doctor not authorized, token missing."
        })
    }
    const token = authHeader.split(" ")[1];

    try {
        const payLoad = jwt.verify(token,JWT_SECRET);
        if(payLoad.role && payLoad.role !== "doctor"){
            return res.status(403).json({success:false,message:"Access Denied(Not a doctor)"});
        }
    } catch (error) {
        
    }
}