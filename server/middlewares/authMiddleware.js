import jwt from "jsonwebtoken";

const protect = async (req,res,next) => {
    let token = req.headers.authorization;
    
    if(!token){
        console.log("No token provided");
        return res.status(401).json({message:"unauthorized"});
    }
    
    // Remove "Bearer " prefix if present
    if(token.startsWith("Bearer ")) {
        token = token.slice(7);
    }
    
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.userId;
        console.log("User authenticated:", req.userId);
        next();
    } catch (error) {
        console.log("Token verification failed:", error.message);
        return res.status(401).json({message:"unauthorized"});
    }
}

export default protect;