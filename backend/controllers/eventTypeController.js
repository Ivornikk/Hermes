class eventTypeController {
    async getAll(req, res, next) {
        res.send("GetAll")
    }
    async create(req, res, next) {
        res.send("Send")
    }
    async delete(req, res) {
        res.send("Delete")
    }
}

const controller = new eventTypeController()
export default controller