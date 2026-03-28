import express from 'express'; 
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import multer from 'multer';
import path from 'path';

import workSnapHistories from '../models/workSnapHistories.model.js';
import { transformUser, transformUsers } from "../transformers/userTransformer.js";
import { transformDesignations } from "../transformers/designationTransformer.js";


export const list = async(req, res)=>{

    try {
        const { year, month, userId } = req.params;
        //const snapData = await workSnapHistories.snapList(year, month, userId);
        const snapData = await workSnapHistories.snapList(year, month, userId);
        return res.status(200).send({
          message: "The attendance has been successfully listed.",
          data: snapData,
        });
      } catch (err) {
        console.error(err);
        return res.status(400).send({
          message: "Something went wrong.",
          data: [],
        });
      }
};