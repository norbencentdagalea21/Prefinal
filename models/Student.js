module.exports = (sequelize, DataTypes) => {
  const Student = sequelize.define("Student", {
    Fullname: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING,
      allowNull:false
    }
  });
  Student.associate = (models) => {
     Student.hasMany(models.Enrollment);

  };
  return Student;
};