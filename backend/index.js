
require("dotenv").config();

const app = require("./app");
const dbConnect = require("./config/database");
const { cloudinaryConnect } = require("./config/cloudinary");

const PORT = process.env.PORT || 4000;

const startServer = async () => {
    try {
        await dbConnect.connect();
        cloudinaryConnect();

        app.listen(PORT, () => {
            console.log(`App is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
