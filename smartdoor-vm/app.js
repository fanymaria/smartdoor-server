if (process.env.NODE_ENV !== "PRODUCTION") require("dotenv").config();
const express = require("express");
const helmet = require("helmet"); // TAMBAHAN 1: Import Helmet
const cors = require("cors");
const cookieParser = require("cookie-parser");
const app = express();

app.set('trust proxy', true);

app.use(helmet({
    contentSecurityPolicy: false,
    crossOriginOpenerPolicy: false,      // Tambahkan ini agar tidak error di console
    crossOriginEmbedderPolicy: false,
    originAgentCluster: false
}));

const fs = require("fs");
const options = {
    key: fs.readFileSync("./ssl/privatekey-pnj.ac.id.key"),
    cert: fs.readFileSync("./ssl/ssl_certificate-pnj.ac.id.crt"),
};
const http = require("http").Server(app);
// const https = require("https").createServer(options, app);
// const io = require("socket.io")(https);
const io = require("socket.io")(http);
const expbs = require("express-handlebars");
const { urlErrorHandler } = require("./services/responseHandler");
const { RabbitConnection } = require("./connection/amqp");
app.io = io;

const path = require("path");
//const livereload = require("livereload");
//const connectLiveReload = require("connect-livereload");
//const liveReloadServer = livereload.createServer();
//liveReloadServer.watch(path.join(__dirname, "views"));
//liveReloadServer.server.once("connection", () => {
//    setTimeout(() => {
//        liveReloadServer.refresh("/");
//    }, 50);
//});
//app.use(require("express-status-monitor")());
//app.use(connectLiveReload());
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cookieParser()); // Cookie parser tetap di sini
app.use(cors());
app.use(express.static("public"));
app.use("/static", express.static("public"));

app.engine(
    "handlebars",
    expbs.engine({ extname: ".hbs", defaultLayout: "base" })
);
app.set("views", "views");
app.set("view engine", "handlebars");

const PORT = process.env.PORT || 8000;
const ROUTER = require("./router");

app.use("/", ROUTER);
app.use(urlErrorHandler);

io.on("connection", (socket) => {
    console.log("A client connected 🚀");
    socket.on("disconnect", () => {
        console.log("A client disconnected 📡");
    });
});

const startServer = async () => {
    await RabbitConnection.createConnection();
    http.listen(PORT, () => {
        console.log(`🤘 SERVER RUNNING IN PORT ${PORT}`);
    });
};

startServer().catch((error) => {
    console.error("Failed to connect to RabbitMQ", error);
    process.exit(1);
});