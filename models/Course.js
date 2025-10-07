module.exports = (sequelize, DataTypes) => {
  const Course = sequelize.define("Course", {
    Title: {
      type: DataTypes.STRING,
      allowNull: false
    },
    Description: {
      type: DataTypes.STRING,
      allowNull:false
    },
     units: {
      type: DataTypes.INTEGER,
      allowNull:false
    }
  });
  Course.associate = (models) => {
    Course.hasMany(models.Enrollment);

  };
  return Course;
};