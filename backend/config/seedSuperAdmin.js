const User =
    require("../models/User");

const seedSuperAdmin =
    async () => {

  try {

    const existingAdmin =
      await User.findOne({

        role:
          "super_admin",
      });

    if (existingAdmin) {

      console.log(
        "Super Admin already exists"
      );

      return;
    }

    await User.create({

      fullName:
        "Super Admin",

      email:
        "admin@medtripz.com",

      mobileNumber:
        "9999999999",

      password:
        "Admin@123",

      role:
        "super_admin",

      isApproved:
        true,
    });

    console.log(
      "Super Admin created"
    );

  } catch (err) {

    console.error(err);
  }
};

module.exports =
    seedSuperAdmin;