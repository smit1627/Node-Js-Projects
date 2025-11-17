const User = require("../Model/UserSchema");
const bcrypt = require('bcrypt');

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: 'Invalid credentials' });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

  // Generate token here, etc.
  res.status(200).json({ message: 'Login successful',userid: user._id });
};

exports.userCreate = async (req, res) => {
    try {
        const { name, lname, email, password } = req.body;
        const user = await User.create({ name, lname, email, password });
//       exports.register = async (req, res) => {
//   const { username, email, password } = req.body;
//   const hashed = await bcrypt.hash(password, 10);
//   const user = await User.create({ username, email, password: hashed });
//   res.status(201).json({ message: 'User registered' });
// };
        if (user) {
            return res.status(200).json({
                success: true,
                message: "User created successfully",
                user
            });
        } else {
            return res.status(400).json({
                success: false,
                message: "User not created",
                user
            });
        }

    } catch (error) {
        console.log(error, "Error creating User");
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });
    }
}

exports.getUser = async (req, res) => {
    try {
        const user = await User.find();
        return res.status(200).json(user);
    } catch (error) {
        console.log(error, "Error getting User");
    }
}

exports.getParticularUser = async (req, res) => {
    try {
        // Destructure the id directly from req.params
        const { id } = req.params;

        // Find the user by id
        const user = await User.findById(id).populate({
            path: 'blog',
            model: 'Blog',
            populate: {
                path: 'user',
                model: 'User'
            },
            populate: {
                path: 'comments',
                model: 'Comment',
                populate: {
                    path: 'userId',
                    model: 'User'
                }
            }
        })

        // Return the user data
        return res.status(200).json(user);

    } catch (error) {
        console.log(error, "Error getting Particular User");
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

exports.updateUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const { name, lname, email, password } = req.body;

        const updateUser = await User.findByIdAndUpdate(userId, { name, lname, email, password });
        if (updateUser) {
            return res.status(200).json({
                success: true,
                message: "User updated successfully",
                user: updateUser
            });
        } else {
            return res.status(400).json({
                success: false,
                message: "User not updated",
                user: updateUser
            });
        }
    } catch (error) {
        console.log(error, "Error updating User");
    }
}
