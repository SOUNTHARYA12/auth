const router = require('express').Router();
const bcrypt = require('bcrypt');
const { User, registerSchema } = require('../model/user');  // FIXED

router.post('/', async (req, res) => {
  const { error, value } = registerSchema.validate(req.body);  // FIXED
  if (error) return res.status(400).send(error.details[0].message);

  const exist = await User.findOne({ email: value.email.toLowerCase() });
  if (exist) return res.status(409).send('User with this email already exists');

  const saltRounds = Number(process.env.SALT_ROUNDS) || 10;
  const passwordHash = await bcrypt.hash(value.password, saltRounds);

  const user = await User.create({
    firstName: value.firstName,
    lastName: value.lastName,
    email: value.email.toLowerCase(),
    passwordHash
  });

  res.status(201).send({
    id: user._id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
  });
});

module.exports = router;
