module.exports.home = (req, res) => {
    const data = {
        layout: "userBase",
        card: "bg-neutral-4",
        styles: ["/style/userCardList.css"],
        scripts: ["/js/user/cardList.js"],
        pageTitle: "This is your card list", // Tambahan
        pageType: "card" // Tambahan
    };
    res.render("user/user", data);
};

module.exports.cardLogs = async (req, res) => {
    const { id } = req.params;
    const data = {
        layout: "userBase",
        card: "bg-neutral-4",
        styles: ["/style/userCardLogs.css"],
        scripts: ["/js/user/cardLogs.js"],
        id,
    };
    res.render("user/userCardLogs", data);
};

module.exports.cardChangePin = (req, res) => {
    const { id } = req.params;
    const data = {
        layout: "userBase",
        card: "bg-neutral-4",
        styles: ["/style/changePin.css"],
        scripts: ["/js/user/cardChangePin.js"],
        id,
    };
    res.render("user/userChangePin", data);
};

module.exports.cardRoom = (req, res) => {
    const { card: id } = req.params;
    const data = {
        layout: "userBase",
        card: "bg-neutral-4",
        styles: [
            "/style/userCardLogs.css",
            "/style/buildingList.css",
            "/style/api.css",
            "/style/userCardRoom.css",
        ],
        scripts: ["/js/user/cardRoomScrolhandler.js", "/js/user/cardRoom.js"],
        id,
    };
    res.render("user/userCardRoom", data);
};

module.exports.myFaceList = (req, res) => {
    const data = {
        layout: "userBase",
        faceMenu: "bg-neutral-4", // Agar menu My Face di sidebar menyala (sesuaikan dengan class active Anda)
        styles: ["/style/userCardList.css"], 
        // Menggunakan script baru yang akan kita buat
        scripts: ["/js/user/faceList.js"], 
        // Variabel untuk mengubah teks di HBS
        pageTitle: "This is your face list",
        pageType: "face" 
    };
    res.render("user/user", data);
};

module.exports.myFaceDetail = (req, res) => {
    const { faceId } = req.params;
    const data = {
        layout: "userBase",
        faceMenu: "bg-neutral-4",
        styles: ["/style/userCardLogs.css"], // Bisa pinjam style card log
        scripts: ["/js/user/facelog.js"],
        id: faceId,
    };
    // Menggunakan template yang kita buat sebelumnya
    res.render("user/userFaceLogs", data); 
};

module.exports.faceRoom = (req, res) => {
    const { faceId } = req.params;
    const data = {
        layout: "userBase",
        faceMenu: "bg-neutral-4", // Menu Face Access di sidebar tetap menyala
        styles: [
            "/style/userCardLogs.css",
            "/style/buildingList.css",
            "/style/api.css",
            "/style/userCardRoom.css", // Menggunakan style yang sudah ada
        ],
        // Memanggil skrip faceRoom.js yang baru kita buat sebelumnya
        scripts: ["/js/user/cardRoomScrolhandler.js", "/js/user/faceRoom.js"], 
        id: faceId, // Mengirim faceId ke elemen HTML
    };
    
    // MENGUBAH RENDER: Sekarang mengarah ke file userFaceRoom.handlebars
    res.render("user/userFaceRoom", data); 
};