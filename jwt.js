import jwt from "jsonwebtoken";

function encryptData()
{
   let message = "Global is a  college";
   console.log(message);

   let encryptMessage = jwt.sign({message}, "12345", {
   expiresIn: "1h",
   });
   console.log(encryptMessage);
}
//encryptData();