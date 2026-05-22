export const adminOnly = (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({ msg: "No user found" });
    }

    if (req.user.role !== "admin") {
      return res.status(403).json({ msg: "Admin access only" });
    }

    next();
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};