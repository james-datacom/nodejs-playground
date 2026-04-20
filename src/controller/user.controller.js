const prisma = require('../lib/prisma');

exports.getUser = async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
};
