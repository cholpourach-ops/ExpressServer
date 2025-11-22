let users = [
    { id: 1, name: 'Bati' },
    { id: 2, name: 'Alazar' },
    { id: 3, name: 'Oliyadd' },

]

//1 controller for creating a new user
exports.createUsers = (req, res) => {
   const newUser = req.body;
    users.push(newUser);
    res.status(201).json(newUser);

}

//2 controller for reading all users
exports.getUsers = (req, res) => {
    res.status(200).json(users);
};

//3 controller for updating a user
exports.updateUser = (req, res) => {
    const { id } = req.params;
    users = users.map(user => user.id == id ? { ...user, ...req.body } : user); //replacing the old user with new user without changing th id
    res.json(users);
    
    }
    
//4 controller for deleting a user
exports. deleteUser = (req, res) => {
    const { id } = req.params;
    users = users.filter( user => user.id != id);
    res.status(204).send();
}