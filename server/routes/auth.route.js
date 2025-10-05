import { Router } from "express";
import authController from "../controllers/auth.controller.js";
import { check, oneOf, validationResult } from "express-validator"
import util from "util"

const authRouter = Router()

function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    console.log(util.inspect(errors.array()));
    return res.status(422).json({ errors: errors.array() });
  }
  next();
};

const signinValidation = [
    oneOf([
        check('phoneNumber')
          .exists()
          .withMessage('phone number is required')
          .isMobilePhone('any', { strictMode: false})
          .withMessage('wrong phone number length'),

        check('email')
          .exists()
          .withMessage('email is required')
          .isEmail()
          .withMessage('email not valid'),
    ]),
    check('password')
        .exists()
        .withMessage('password is required')
];

const signupValidation = [
    check('phoneNumber')
        .exists()
        .withMessage('phone number is required')
        .isMobilePhone('any', { strictMode: false})
        .withMessage('wrong phone number length'),
    check('email')
        .exists()
        .withMessage('email is required')
        .isEmail()
        .withMessage('email not valid'),
    check('password')
        .exists()
        .withMessage('password is required')
];


authRouter.post('/signup', signupValidation,handleValidationErrors, authController.signup);
authRouter.post('/signin', signinValidation, handleValidationErrors, authController.signin);

export default authRouter;
