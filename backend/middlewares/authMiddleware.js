// const JWT = require("jsonwebtoken");

// module.exports = async (req, res, next) => {
//   try {
//     const authHeader = req.headers["authorization"];
//     console.log("AUTH HEADER:", authHeader);

//     if (!authHeader) {
//       return res.status(401).send({
//         success: false,
//         message: "No token provided",
//       });
//     }

//     const token = authHeader.split(" ")[1];
//     // const token = req.headers.authorization.split(" ")[1];

//     JWT.verify(token, process.env.JWT_SECRET, (err, decoded) => {
//       if (err) {
//         // console.log("JWT ERROR:", err); //  ADD THIS
//         console.log("JWT ERROR FULL:", err.name, err.message);
//         return res.status(401).send({
//           success: false,
//           message: "Invalid token",
//         });
//       }
//       req.user = decoded;
//       // req.userId = decoded.userId || decoded._id;
//       // req.userId = decoded._id;
//       next();
//     });
//     // } catch (error) {
//     //   console.log("AUTH ERROR:", error);
//     //   res.status(401).send({
//     //     success: false,
//     //     message: "Auth failed",
//     //   });
//     // }
//   } catch (error) {
//     console.log("AUTH ERROR FULL:", error.message);
//     res.status(401).send({
//       success: false,
//       message: "Auth failed",
//     });
//   }
// };

const JWT = require("jsonwebtoken");

module.exports = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    console.log("AUTH HEADER:", authHeader);

    if (!authHeader) {
      return res.status(401).send({
        success: false,
        message: "No Token Provided",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = JWT.verify(token, process.env.JWT_SECRET);

    console.log("DECODED:", decoded); // debug

    // STORE DATA HERE
    req.user = decoded;

    next();
  } catch (error) {
    console.log("AUTH ERROR:", error);
    return res.status(401).send({
      success: false,
      message: "Invalid Token",
    });
  }
};
