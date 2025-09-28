const shopR = require("./shop");
const countryR = require("./country");

exports.routersInit = (app) => {
    app.use("/", shopR);
    app.use("/country", countryR);
}

