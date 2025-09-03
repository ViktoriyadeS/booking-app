import logger from "../utils/log.js"

const log = (req,res,next)=>{
    const start = new Date()

    next()

    const ms = new Date() - start
    logger.info(
        `${req.method} ${req.orginalUrl}. Status: ${res.statusCode}. Duraction: ${ms} ms.`
    )
}

export default log