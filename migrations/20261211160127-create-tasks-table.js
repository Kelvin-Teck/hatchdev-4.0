'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */

    await queryInterface.createTable('tasks', {
       id: {
            type: Sequelize.INTEGER,
            autoIncrement: true,
        allowNull: false,
            primaryKey: true
          },
          title: {
            type: Sequelize.STRING,
            allowNull: false,
          },
          description: {
            type: Sequelize.TEXT,
            allowNull: true,
          },
          dueDate: {
            type: Sequelize.DATE,
            allowNull: false,
          },
          priority: {
            type: Sequelize.ENUM("high", "medium", "low"),
            allowNull: false,
          },
          status: {
            type: Sequelize.ENUM("pending", "in-progress", "completed", "canceled"),
            allowNull: false,
            defaultValue: "pending",
          },
          assignerId: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
              model: "users",
              key: "id",
            },
          },
          assigneeId: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
              model: "users",
              key: "id",
            },
      },
      createdAt: {
        type: Sequelize.DATE,
        
      },
      updatedAt: {
        type: Sequelize.DATE
      }
    })

  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */


    await queryInterface.dropTable('tasks')
  }
};
