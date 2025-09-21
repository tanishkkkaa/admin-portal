const { constants }= require("../constants")

const errorHandler = (err, req, res, next) => {
    if(!err) return next();

    let status = req.statusCode || 500

    if(err.name === "SequelizeValidationError"  || err.name === "sequelizeValidationError"){
        status = constants.VALIDATION_ERROR
    }

    switch(status){
        case constants.VALIDATION_ERROR:
            res.status(status).json({
                title : "Validation Failed",
                message: err.message,
                stackTree: err.stack,
            })
            break;

        case constants.NOT_FOUND:
            res.status(status).json({
                title: "Not Found",
                message: err.message,
                stackTree: err.stack
            })
            break;

        case constants.UNAUTHORIZED:
            res.status(status).json({
                title: "Unauthorized",
                message: err.message,
                stackTree: err.stack
            })
            break;

        case constants.FORBIDDEN:
            res.status(status).json({
                title: "Forbidden",
                message: err.message,
                stackTree: err.stack
            })
            break;

        case constants.SERVER_ERROR:
            res.status(status).json({
                title: "Server Error",
                message: err.message,
                stackTree: err.stack
            })
            break;

        default:
            res.status(status).json({
                title: "Error",
                message: err.message,
                stackTree: err.stack,
            })
            break;

    }
}

module.exports = errorHandler