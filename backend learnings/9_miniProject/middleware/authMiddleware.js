import { validateToken } from "../utils/tokens.js"

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization

    const token = authHeader?.startsWith("Bearer ")
        ? authHeader.split(" ")[1]
        : null

    console.log("token ", token)

    if (token && validateToken(token)) {
        req.user = { name: "sakshi", id: 1 }
        next()
    }

    return res.status(401).send({
        message: "unauthorized access"
    })
}

export default authMiddleware