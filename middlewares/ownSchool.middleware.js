// middlewares/ownSchool.middleware.js
module.exports = (req, res, next) => {
  const { role, school_id } = req.user;     // comes from auth.middleware
  const requestedSchoolId = req.params.schoolId;

  // Admins can always view
  if (role === "admin") return next();

  // Users can view only their own school
  if (role === "user" && school_id === requestedSchoolId) {
    return next();
  }

  return res.status(403).json({ message: "Forbidden: cannot view other schools' transactions" });
};
