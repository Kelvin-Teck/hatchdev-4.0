"use strict";

const bcrypt = require("bcrypt");

const SEED_USERS = [
  {
    firstName: "Amina",
    lastName: "Bello",
    email: "amina.bello@example.com",
    phoneNumber: "+2348011110001",
  },
  {
    firstName: "Chidi",
    lastName: "Okafor",
    email: "chidi.okafor@example.com",
    phoneNumber: "+2348011110002",
  },
  {
    firstName: "Tunde",
    lastName: "Adeyemi",
    email: "tunde.adeyemi@example.com",
    phoneNumber: "+2348011110003",
  },
  {
    firstName: "Ngozi",
    lastName: "Nwosu",
    email: "ngozi.nwosu@example.com",
    phoneNumber: "+2348011110004",
  },
  {
    firstName: "Ibrahim",
    lastName: "Sadiq",
    email: "ibrahim.sadiq@example.com",
    phoneNumber: "+2348011110005",
  },
  {
    firstName: "Zainab",
    lastName: "Musa",
    email: "zainab.musa@example.com",
    phoneNumber: "+2348011110006",
  },
  {
    firstName: "Daniel",
    lastName: "Eze",
    email: "daniel.eze@example.com",
    phoneNumber: "+2348011110007",
  },
  {
    firstName: "Kemi",
    lastName: "Balogun",
    email: "kemi.balogun@example.com",
    phoneNumber: "+2348011110008",
  },
  {
    firstName: "Samuel",
    lastName: "Mensah",
    email: "samuel.mensah@example.com",
    phoneNumber: "+2348011110009",
  },
  {
    firstName: "Fatima",
    lastName: "Lawal",
    email: "fatima.lawal@example.com",
    phoneNumber: "+2348011110010",
  },
];

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const now = new Date();
    const hashedPassword = await bcrypt.hash("Password123!", 10);

    const rows = SEED_USERS.map((user) => ({
      ...user,
      password: hashedPassword,
      createdAt: now,
      updatedAt: now,
    }));

    await queryInterface.bulkInsert("users", rows, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(
      "users",
      {
        email: {
          [Sequelize.Op.in]: SEED_USERS.map((user) => user.email),
        },
      },
      {},
    );
  },
};
