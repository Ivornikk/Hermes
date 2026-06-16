class UserController {
    async register(req, res, next) {
        res.send("Register")
    }
    async login(req, res, next) {
        res.send("Login")
    }
}

const userController = new UserController()
export default userController