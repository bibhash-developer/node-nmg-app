import express from 'express';
import * as loopController from '../controllers/loopController.js';
import * as userController from '../controllers/userController.js';
import * as attendanceController from '../controllers/attendanceController.js';
import { userDetails } from '../controllers/lookupController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();


  router.get('/routeTest', (req, res) => {
    res.status(200).send({ message: "Successful route test." });
  });

  router.get('/queeJob', loopController.queeJob);

   // Logic url
  // router.get('/reverseLoop', loopController.reverseLoops);
  // router.get('/sumLoop',     loopController.sumLoop);
  // router.get('/maxValue',    loopController.maxValue);
  // router.get('/ascValue',    loopController.ascValue);
  // router.get('/stringReverse', loopController.stringReverse);
  // router.get('/facetorialno', loopController.facetorialno);
  // router.get('/primeNo', loopController.primeNo);
  // router.get('/dublicateValue', loopController.dublicateValue);

  // MongoDB url
  router.post('/signin', userController.signin);
  router.post('/login', userController.login);
  router.get('/userList', verifyToken, userController.userList);
  router.get('/department', verifyToken, userController.department);

  router.get('/designation', verifyToken, userController.designation);
  router.post('/designation/create', verifyToken, userController.createDesignation);
  router.delete('/designation/:id', verifyToken, userController.deleteDesignation);
  router.get('/designation/:id', verifyToken, userController.changeStatusDesignation);
  router.get('/designation/edit/:id', verifyToken, userController.editDesignation);
  router.post('/designation/update/:id', verifyToken, userController.updateDesignation);
 //router.delete('/userDelete/:id', verifyToken, userController.userDelete);

  router.get('/attendance/:year/:month/:userId', verifyToken, attendanceController.list);

  // Testing Purpose
  router.get('/userDetails/:username', userDetails);

  router.get('/logout', verifyToken, userController.logout);


  export default (app) => {
    app.use('/api', router);
  };