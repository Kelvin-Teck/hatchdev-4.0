"use strict";

const PRIORITIES = ["high", "medium", "low"];
const STATUSES = ["pending", "in-progress", "completed", "canceled"];

const ACTIONS = [
  "Review",
  "Implement",
  "Refactor",
  "Test",
  "Document",
  "Audit",
  "Optimize",
  "Deploy",
  "Debug",
  "Validate",
];

const SUBJECTS = [
  "user authentication flow",
  "task filtering endpoint",
  "pagination query params",
  "PostgreSQL connection pooling",
  "JWT token expiration handling",
  "role-based access middleware",
  "request payload validation",
  "database migration scripts",
  "API error response formatting",
  "order status notifications",
];

const TASK_COUNT = 100;

function buildTaskTitle(index) {
  const action = ACTIONS[index % ACTIONS.length];
  const subject = SUBJECTS[Math.floor(index / ACTIONS.length) % SUBJECTS.length];
  const number = index + 1;
  return `${action} ${subject} (#${number})`;
}

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const [users] = await queryInterface.sequelize.query(
      "SELECT id FROM users ORDER BY id ASC",
    );

    if (!users.length) {
      throw new Error("Cannot seed tasks: no users found in 'users' table.");
    }

    const now = new Date();
    const tasks = Array.from({ length: TASK_COUNT }, (_, index) => {
      const assigner = users[index % users.length];
      const assignee = users[(index + 1) % users.length];
      const dueDate = new Date(now.getTime() + (index - 15) * 86400000);

      return {
        title: buildTaskTitle(index),
        description: `Automated seed task #${index + 1}: coordinate with team and verify acceptance criteria.`,
        dueDate,
        priority: PRIORITIES[index % PRIORITIES.length],
        status: STATUSES[index % STATUSES.length],
        assignerId: assigner.id,
        assigneeId: assignee.id,
        createdAt: now,
        updatedAt: now,
      };
    });

    await queryInterface.bulkInsert("tasks", tasks, {});
  },

  async down(queryInterface, Sequelize) {
    const titles = Array.from({ length: TASK_COUNT }, (_, index) =>
      buildTaskTitle(index),
    );

    await queryInterface.bulkDelete(
      "tasks",
      {
        title: {
          [Sequelize.Op.in]: titles,
        },
      },
      {},
    );
  },
};
