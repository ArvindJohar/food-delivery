import jwt from "jsonwebtoken";

// ✅ Check if user is logged in
export const protect = (req, res, next) => {
  let token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ msg: "No token provided" });
  }

  try {
    // expects: "Bearer <token>"
    const actualToken = token.split(" ")[1];

    const decoded = jwt.verify(actualToken, process.env.JWT_SECRET);

    req.user = decoded; // { id, role }

    next();
  } catch (err) {
    return res.status(401).json({ msg: "Invalid token" });
  }
};

// ✅ Check if user is admin
export const adminOnly = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ msg: "Unauthorized" });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({ msg: "Admin access only" });
  }

  next();
};