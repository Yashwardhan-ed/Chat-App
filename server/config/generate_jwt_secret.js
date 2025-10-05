import crypto from "crypto"
const secretKey = crypto.randomBytes(16).toString('hex'); 
console.log(secretKey);