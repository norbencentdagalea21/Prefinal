module.exports = (sequelize, DataTypes) => {
  const Enrollment = sequelize.define("Enrollment", {
    enrollment_date: {
      type: DataTypes.DATE,
      allowNull: false
    },
    status: {
      type: DataTypes.STRING,
      allowNull:false
    }
  });
  Enrollment.associate = (models) => {
    Enrollment.belongsTo(models.Student);
    Enrollment.belongsTo(models.Course);

  };
  return Enrollment;
};