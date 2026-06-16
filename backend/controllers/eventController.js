class  EventController {
    async getAll(req, res, next) {
        res.send("GetAll")
    }
    async getOne(req, res, next) {
        const {id} = req.params
        res.send(`GetOne ${id}`)
        
    }
    async create(req, res, next) {
        res.send("Create")
        
    }
    async delete(req, res) {
        res.send("Delete")

    }
}

const eventController = new EventController()
export default eventController