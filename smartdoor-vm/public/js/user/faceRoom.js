// startLoader();

// Info: Class HTML tetap menggunakan bawaan template 'card' agar elemen tetap terdeteksi
const faceIdContainer = document.querySelector(".card-number");
const faceId = faceIdContainer.getAttribute("data-id");
const faceIcon = document.querySelector(".card-icon");
const roomContainer = document.querySelector(".request-room");
const buildingContainer = document.querySelector(".building-container");
const accessableRoomContainer = document.querySelector(".accessable-table-container");
const loadMoreRoomList = document.querySelector("#load-more");
const loadMoreBuildingList = document.querySelector("#loadMoreBuilding");
const loadMoreAccessableRoom = document.querySelector("#load-more-accessable-room");
const searchValue = document.querySelector("#searchForm");
const searchBtn = document.querySelector("#searchBtn");
let buildingId = "all";

// INFO: Ubah parameter cardNumber menjadi faceId, dan sesuaikan URL request-nya
const roomRequestTemplate = ({ room: { ruid, name, id }, no, faceId }) => {
    return `
    <div class="table-row d-flex align-items-center py-1 py-md-2 justify-content-between px-3 hardware--list-item" id="room-${id}" data-id="${id}" data-url="/api/v1/face/room/request?ruid=${ruid}&faceId=${faceId}">
        <span class="table-data align-middle text-center text-neutral-2">${no}</span>
        <p class="table-data text-center text-neutral-2" data-id="${ruid}">${ruid}</p>
        <p class="table-data text-center text-neutral-2">${name}</p>
        <span class="table-data text-center align-bottom text-blue-4 fw-bold pointer bg-blue-2 py-1 rounded-13 choose" onclick="requestRoom('${id}')">
            Request
        </span>
    </div>
    `;
};

const accesableRoomTemplate = ({ ruid, name, id }) => {
    return `
    <div class="row bg-neutral-7 p-2 rounded-10 mt-2 accessables-room" data-accessable-room=${id}>
        <div class="col-6">
            <p class="text-center text-neutral-2">${ruid}</p>
        </div>
        <div class="col-6">
            <p class="text-center text-neutral-2">${name}</p>
        </div>
    </div>
    `;
};

const basicInfoLoader = (data) => {
    // Menyesuaikan pemanggilan data untuk wajah
    const faceName = data.info.face_name || "Face Access";
    faceIdContainer.textContent = faceName + " Accessable Room";
    // Ikon langsung diarahkan ke icon_face.svg statis karena wajah tidak punya tipe/jenis
    faceIcon.setAttribute("src", `/image/icon_face.svg`);
};

// INFO: Basic Room info
const basicInfoErrHandler = (err) => {
    showToast({
        theme: "danger",
        title: err,
        desc: "Failed to load face info",
    });
};

// GET INFO WAJAH: URL diubah ke /api/v1/face/...
generalDataLoader({
    url: `/api/v1/face/u/${faceId}`,
    func: basicInfoLoader,
    errHandler: basicInfoErrHandler,
});

const requestRoom = async (id) => {
    const url = document.querySelector(`#room-${id}`).getAttribute("data-url");
    const resp = await setter({
        url,
    });
    // Optional: Bisa tambah showToast sukses di sini kalau butuh notif
};

// INFO: Room List (Tetap pakai API Room karena ini daftar seluruh ruangan)
const firstRoomListLoader = (data) => {
    data.forEach((room) => {
        let no = document.querySelectorAll(".hardware--list-item");
        roomContainer.insertAdjacentHTML(
            "beforeend",
            roomRequestTemplate({ room, no: no.length + 1, faceId })
        );
    });
};

generalDataLoader({
    url: `/api/v1/room/u/list`,
    func: firstRoomListLoader,
});

loadMoreRoomList.addEventListener("click", () => {
    const cursor = lastCursorFinder(".hardware--list-item", "id");
    if (searchValue.value.length === 0 && buildingId === "all") {
        generalDataLoader({
            url: `/api/v1/room/u/list?cursor=${cursor}`,
            func: firstRoomListLoader,
        });
    }

    if (searchValue.value.length > 0 && buildingId === "all") {
        generalDataLoader({
            url: `/api/v1/room/u/list?cursor=${cursor}&search=${searchValue.value}`,
            func: firstRoomListLoader,
        });
    }

    if (searchValue.value.length === 0 && buildingId !== "all" && buildingId.length > 0) {
        generalDataLoader({
            url: `/api/v1/room/u/list?cursor=${cursor}&building=${buildingId}`,
            func: firstRoomListLoader,
        });
    }

    if (searchValue.value.length > 0 && buildingId !== "all" && buildingId.length > 0) {
        generalDataLoader({
            url: `/api/v1/room/u/list?search=${searchValue.value}&building=${buildingId}&cursor=${cursor}`,
            func: firstRoomListLoader,
        });
    }
});

searchBtn.addEventListener("click", () => {
    roomContainer.textContent = "";
    if (searchValue.value.length > 0 && buildingId !== "all" && buildingId.length > 0) {
        generalDataLoader({
            url: `/api/v1/room/u/list?search=${searchValue.value}&building=${buildingId}`,
            func: firstRoomListLoader,
        });
    }

    if (searchValue.value.length > 0 && buildingId === "all") {
        generalDataLoader({
            url: `/api/v1/room/u/list?search=${searchValue.value}`,
            func: firstRoomListLoader,
        });
    }
});

// INFO: Building List (Tetap pakai API Building karena ini daftar seluruh gedung)
const buildingSelectorHandler = (id) => {
    searchValue.value = "";
    document.querySelectorAll(".building-list-item").forEach((e) => {
        e.classList.remove("bg-blue-4");
        e.classList.add("bg-blue-3");
    });
    document.getElementById("building-" + id).classList.remove("bg-blue-3");
    document.getElementById("building-" + id).classList.add("bg-blue-4");
    roomContainer.textContent = "";
    
    if (id !== "all") {
        buildingId = id;
        generalDataLoader({
            url: `/api/v1/room/u/list/?building=${buildingId}`,
            func: firstRoomListLoader,
        });
    } else {
        buildingId = "all";
        generalDataLoader({
            url: `/api/v1/room/u/list/`,
            func: firstRoomListLoader,
        });
    }
};

const buildingDataTemplate = (data) => {
    return `
        <p class="building-list-item px-4 py-1 rounded-10 fw-bold text-neutral-7 bg-blue-3 me-2" 
            id="building-${data.id}" 
            data-id="${data.id}" 
            onclick="buildingSelectorHandler('${data.id}')">
            ${data.name}
        </p>
    `;
};

const buildingListLoader = (data) => {
    data.forEach((building) => {
        buildingContainer.insertAdjacentHTML(
            "beforeend",
            buildingDataTemplate(building)
        );
    });
};

generalDataLoader({
    url: `/api/v1/building/u/list`,
    func: buildingListLoader,
});

loadMoreBuildingList.addEventListener("click", () => {
    const cursor = lastCursorFinder(".building-list-item", "id");
    generalDataLoader({
        url: `/api/v1/building/u/list?cursor=${cursor}`,
        func: buildingListLoader,
    });
});

// INFO: Accessable Room (Daftar ruangan yang bisa diakses oleh Wajah ini)
const accessableRoomLoader = (data) => {
    data.forEach((room) => {
        accessableRoomContainer.insertAdjacentHTML(
            "beforeend",
            accesableRoomTemplate(room)
        );
    });
};

const accessableRoomErrHandler = (err) => {
    showToast({
        theme: "danger",
        title: err,
        desc: "Failed to load face accessable room list",
    });
};

// URL Diubah khusus untuk face
generalDataLoader({
    url: `/api/v1/face/room/accesable/${faceId}`,
    func: accessableRoomLoader,
    errHandler: accessableRoomErrHandler,
});

loadMoreAccessableRoom.addEventListener("click", () => {
    const cursor = lastCursorFinder(".accessables-room", "accessable-room");
    // URL Diubah khusus untuk face
    generalDataLoader({
        url: `/api/v1/face/room/accesable/${faceId}?cursor=${cursor}`,
        func: accessableRoomLoader,
        errHandler: accessableRoomErrHandler,
    });
});