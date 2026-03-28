const transformUser = (user) => {
  return {
    id: user._id ?? user.id,
    id: user.id,
    fullname: user.fullname,
    Username: user.username,
    email: user.email,
    mobile: user.mobile,
    createdAt: user.createdAt,
  };
};


const transformUsers = (users) => {
  return users.map(transformUser);
};

export { transformUser, transformUsers }; // ES module syntax