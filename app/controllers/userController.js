// import express from 'express'; 
// import jwt from 'jsonwebtoken';
// import bcrypt from 'bcryptjs';
// import mongodb from 'mongodb';

// import User from '../models/mysqlUser.model';
// import connectDB from '../models/database.js';
// import { transformUser } from "../transformers/userTransformer";
// import { verifyToken } from '../middleware/auth';

// exports.signin = async (req, res)=>{

//       try{
//             await connectDB();

//             const existing = await User.findOne({ email: req.body.email });
//             if (existing) return res.status(400).json({ "message": 'User already exists', "data": [] });
            
//             const hashedPassword = await bcrypt.hash(req.body.password, 10);

//             const newUser = new User({
//               fullname: req.body.fullname,
//               mobile: req.body.mobile,
//               email: req.body.email,
//               password: hashedPassword,
//               username: req.body.username,
//             });

//             const savedUser = await newUser.save();

//             /// Generate JWT Token
//             const payload = {
//                   id: savedUser._id,
//                   email: savedUser.email,
//                   role: savedUser.role || 'public', // include role if needed
//             };

//             const token = jwt.sign(payload, 'your_jwt_secret_key', {expiresIn: process.env.JWT_EXPIRES_IN || '1d'});

//             var transformedUser = transformUser(savedUser);
//             var userWithToken = { ...transformedUser, token };
           
//             return res.status(201).json({"message": "User has been successfully registered.", "data": userWithToken});
            
            
//       }catch(error){
//           return res.status(500).json({"message": "Oops something went wrong.", "data": error.message });
//       }
// }

// exports.login = async (req, res)=>{

//   try{
//         await connectDB();
//         const userData = await User.findOne({ email: req.body.email });
        
//         if (!userData) {
//             return res.status(400).json({"message": "Email Id is incorrect.","data": [] });
//         }

//         const isPasswordMatch = await bcrypt.compare(req.body.password, userData.password);

//         if (isPasswordMatch){

//             // Generate JWT Token
//             const payload = {
//                   id: userData._id,
//                   email: userData.email,
//                   role: userData.role || 'public', // include role if needed
//             };

//             const token = jwt.sign(payload, 'your_jwt_secret_key', {expiresIn: process.env.JWT_EXPIRES_IN || '1d'});

//             var transformedUser = transformUser(userData);
//             var userWithToken = { ...transformedUser, token };
//             return res.status(200).json({ "message": 'User has been successfully login.', "data": userWithToken });
//         }else{
          
//             return res.status(400).json({"message": "Email or password is incorrect.", "data": [] });
//         }
        
        
//   }catch(error){
//        res.status(500).json({"message": "Oops something went wrong.", "data": error.message });
//   }
// }


// exports.userList = async(req, res)=>{

//       try{
//             console.log(req.user);
//             await connectDB();
//             const userList = await User.find().sort({createdAt:-1});
//             var transformedUser = userList.map(transformUser);

//             const data = {
//                   authUser: req.user,
//                   userList: transformedUser
//             };

//             return res.status(200).send({"message": "Successfully fetch user list.", 'data':data});

//       }catch(error){
//            return res.status(500).send({"message": "Something went wrong.", 'data':[]});
//       }
          
// };


// exports.userDelete = async (req, res) =>{

//       try{
//             await connectDB();
//             const userId = req.params.id;

//             console.log(userId);

//             const deleteUser = await User.findByIdAndDelete(userId);

//             if (deleteUser.deletedCount == 0) {
//                   return res.status(404).send({ message: "User not found or already deleted" });
//             }

//             //console.log(deleteUser);

//             return res.status(200).send({"message":"Record has been successfully deleted."})
//       }catch(error){
//          return res.status(500).send({"message": "Something went wrong.", "data":error.message});
//       }   

// };


// ************************  Start Mysql Functionality  **************************************

import express from 'express'; 
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import multer from 'multer';
import path from 'path';

import User from '../models/mysqlUser.model.js';
import { transformUser, transformUsers } from "../transformers/userTransformer.js";
import { transformDesignations } from "../transformers/designationTransformer.js";
import { blacklistedTokens } from '../middleware/auth.js';

export const signin = async(req, res) => {
    let hashedPassword = await bcrypt.hash(req.body.password, 10);
    const user = {
        fullname: req.body.fullname,
        mobile: req.body.mobile,   // Corrected
        email: req.body.email,     // Corrected
        password: hashedPassword,
        username: req.body.username,
        created_at: new Date()
    };

    
    User.create(user, (err, results) => {
        if (err) {
            return res.status(400).send({error: "Something went wrong.", data: [err.message]});

        } else {
           const payload={   // Generate JWT Token
                  id: results.insertId,
                  mobile: req.body.mobile,
                  email: req.body.email,
                  username: req.body.username,
            }
            const token = jwt.sign(payload, 'your_jwt_secret_key', {expiresIn: process.env.JWT_EXPIRES_IN || '1d'});

            var transformedUser = transformUser(results);
            var userWithToken = { ...transformedUser, token };

            return res.status(200).send({success: "Successfully Inserted.", data: userWithToken});
        }
    });
  };
  
  


  export const login = async(req, res)=>{
      
      const userData = await User.userVerify({email:req.body.email}, (err, results) =>{
            
            if(err){
                  return res.status(400).send({ "message": 'Something is wrong.', "data":[] });
            }else{
                  if(results.length == 0){
                     return res.status(200).send({"message" : "The email has been not isset.", "data":[]});
                  }else{
                     let comparePassword = bcrypt.compare(req.body.password, results[0].password);
                     if(comparePassword){
                        let token = jwt.sign({email: req.body.email},'your_jwt_secret_key', {expiresIn: process.env.JWT_EXPIRES_IN || '1d'});
                        let transformedUser = transformUser(results[0]);
                        let userWithToken ={...transformedUser, token};
                        return res.status(200).send({"message" : "The user has been successfully login.", "data":[userWithToken]});
                     }else{
                        return res.status(401).send({"message":"Password has been invalide.", "data":[]});
                     }
                        
                  }
            }

      });
};

export const userList = async(req, res)=>{

      const userList = await User.userList((err, results) =>{
            if(err){
                  return res.status(200).send({"message": "Something is wronge."});
            }
            //console.log(results);
            const transformedUser = transformUsers(results);
            return res.status(200).send({"message" :"Successfully User List.", "data":transformedUser});
      });

}

export const designation = async(req, res)=>{

      const page = parseInt(req.query.page) || 1;   // current page
      const limit = parseInt(req.query.limit) || 10; // default 10 records
      const offset = (page - 1) * limit;

      const results = await User.designationList(limit, offset, req);
      const total = await User.designationCount();
      const transformedDesignation = transformDesignations(results);

      return res.status(200).json({message: "Successfully fetched Designation List.",pagination: {
              total,
              page,
              limit,
              totalPages: Math.ceil(total / limit),
            },
            data: transformedDesignation,
          });

}


 // Storage configuration
 const storage = multer.diskStorage({
      destination: (req, file, cb) => {
      cb(null, "public/uploads/"); // Save all files in "uploads/"
      },
      filename: (req, file, cb) => {
      cb(null, Date.now() + path.extname(file.originalname)); // unique name
      },
  });
  
  // Initialize multer
  const upload = multer({ storage });


  export const createDesignation = async(req, res)=>{

      upload.fields([
            { name: "image", maxCount: 1 },
            { name: "docsFile", maxCount: 1 },
          ])(req, res, (err) => {

            if (err) {
                 return res.status(400).json({ error: "File upload error", details: err.message });
            }

            let image = req.files?.image?.[0]?.filename;
            let docsFile = req.files?.docsFile?.[0]?.filename;
            //console.log("Image:", req.files?.image?.[0]);
            //console.log("Docs:", req.files?.docsFile?.[0]);

            const designation = {
                  department_id: 49,
                  department_name: req.body.department,
                  name: req.body.name,
                  desc: req.body.desc,
                  image: image,
                  file: docsFile,
                  status: true,
                  created_at: new Date()
            }; 

            console.log(designation);

            User.createDesignation(designation, (err, results) => {
                  if (err) {
                        return res.status(400).send({status:400, message: "Something went wrong.", data: [err.message]});
            
                  } else {
                        return res.status(200).send({status:200, message: "Successfully Submitted Designations Records ##.", data:results});
                  }
            });
      });
}

export const deleteDesignation = async(req, res)=>{

      const { id } = req.params;

      const results = await User.departmentDelete(id, (err, results) => {
            if (err) {
                  return res.status(400).send({status:400, message: "Something went wrong.", data: [err.message]});
      
            } else {
                  return res.status(200).send({status:200, message: "Successfully Deleted Designations.", data:results});
            }
      });
}

export const changeStatusDesignation = async(req, res)=>{

      const { id } = req.params;

      const results = await User.departmentChangeStatus(id, (err, results) => {
            if (err) {
                  return res.status(400).send({status:400, message: "Something went wrong.", data: [err.message]});
      
            } else {
                  return res.status(200).send({status:200, message: "Successfully updated Designations.", data:results});
            }
      });
}

export const department = async(req, res)=>{

      const results = await User.departmentList();
      const data = results.map(row => row.department_name);
  
      return res.status(200).json({message: "Successfully fetched Department List.",data:data });
}

export const editDesignation = async(req, res)=>{    

      const { id } = req.params;

      const results = await User.departmentEdit(id, (err, results) => {
            if (err) {
                  return res.status(400).send({status:400, message: "Something went wrong.", data: [err.message]});
      
            } else {
                  const baseURL = `${req.protocol}://${req.get('host')}/public/uploads/`;
                  const formattedData = results.map(item => ({
                        ...item,
                        image: item.image ? baseURL + item.image : null,
                        file: item.file ? baseURL + item.file : null
                      }));
                  return res.status(200).send({status:200, message: "Successfully Designations List.", data:formattedData});
            }
      });
}

export const updateDesignation = async(req, res) =>{
      const {id} = req.params;

      upload.fields([
            { name: "image", maxCount: 1 },
            { name: "docsFile", maxCount: 1 },
          ])(req, res, (err) => {

            if (err) {
                 return res.status(400).json({ error: "File upload error", details: err.message });
            }

            let image = req.files && req.files.image ? req.files.image[0].filename : null;
            let docsFile = req.files && req.files.docsFile ? req.files.docsFile[0].filename : null;

            const designation = {
                  department_id: 49,
                  department_name: req.body.department,
                  name: req.body.name,
                  desc: req.body.desc,
                  image: image,
                  file: docsFile,
                  status: true,
                  created_at: new Date()
            }; 

            User.designationUpdate(designation, id, (err, results) => {
                  if (err) {
                        return res.status(400).send({status:400, message: "Something went wrong.", data: [err.message]});
            
                  } else {
                        return res.status(200).send({status:200, message: "Successfully Updated Designations Records.", data:results});
                  }
            });
      });
};



export const logout = async(req, res)=>{

      const token = req.headers.authorization?.split(' ')[1];
      blacklistedTokens.push(token); 

      return res.status(200).send({message: "User has been successfully logged out.", data: [req.user]});
}

