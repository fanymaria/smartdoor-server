document.addEventListener("DOMContentLoaded", () => {
    const faceContainer = document.querySelector(".card--list-container");
    const searchForm = document.querySelector(".serach--form"); 
    const loadMoreBtn = document.querySelector("#load-more");

    // Sembunyikan Search dan Load More khusus di halaman Face
    if (searchForm) searchForm.style.display = "none";
    if (loadMoreBtn) loadMoreBtn.style.display = "none";

    // DUMMY DATA
    const dummyFaces = [
        { id: 1, face_id: "face_001", name: "My Face Access" }
    ];

    // TEMPLATE 100% IDENTIK DENGAN CARD LIST + KOTAK LOGO BIRU FACE ID
    const faceTemplate = ({ name, face_id, id }) => {
        return `
        <div class="card--list-item mt-3 pe-sm-5 pe-3 d-flex flex-column flex-sm-row align-items-between align-items-sm-center justify-content-between bg-neutral-7 shadow-c-1 p-3 rounded-13" data-cursor=${id}>
            
            <div class="icon-box rounded-10 position-relative d-flex justify-content-center align-items-center me-sm-4" style="width: 140px; height: 140px; overflow: hidden; background: #219ef4; flex-shrink: 0;">
                <span class="position-absolute top-0 start-0 text-white fw-bold m-2" style="font-size: 0.65rem; z-index: 2;">FACE ID</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="55" height="55" fill="white" class="bi bi-person-bounding-box" viewBox="0 0 16 16" style="z-index: 1;">
                    <path d="M1.5 1a.5.5 0 0 0-.5.5v3a.5.5 0 0 1-1 0v-3A1.5 1.5 0 0 1 1.5 0h3a.5.5 0 0 1 0 1h-3zM11 .5a.5.5 0 0 1 .5-.5h3A1.5 1.5 0 0 1 16 1.5v3a.5.5 0 0 1-1 0v-3a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 1-.5-.5zM.5 11a.5.5 0 0 1 .5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 1 0 1h-3A1.5 1.5 0 0 1 0 14.5v-3a.5.5 0 0 1 .5-.5zm15 0a.5.5 0 0 1 .5.5v3a1.5 1.5 0 0 1-1.5 1.5h-3a.5.5 0 0 1 0-1h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 1 .5-.5z"/>
                    <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H3zm8-9a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/>
                </svg>
            </div>

            <div class="card-profile d-flex flex-column flex-sm-row justify-content-start align-items-start align-items-sm-center">
                <div class="ms-0 ms-sm-4 mt-3 mt-sm-0">
                    <h5 class="fw-bold text-blue-4">${name || "My Face Access"}</h5>
                    <p class="text-blue-3">${face_id}</p>
                </div>
            </div>

            <a href="/face/room/${face_id}" class="text-blue-3 fw-bold d-flex align-items-center mt-sm-0 mt-2 text-decoration-none">
                <img src="/image/icon_room.svg" alt="" class="room-icons">
                <p class="ms-2 mb-0">Room Settings</p>
            </a>
            
            <a href="/face/detail/${face_id}" class="ms-0 ms-sm-5 me-5 text-blue-3 fw-bold d-flex align-items-center mt-sm-0 mt-2 text-decoration-none">
                <img src="/image/icon_log.svg" alt="" class="room-icons">
                <p class="ms-2 mb-0">History & Face Settings</p>
            </a>
        </div>
        `;
    };

    // Render Data Awal
    if (faceContainer) {
        faceContainer.innerHTML = "";
        dummyFaces.forEach(face => {
            faceContainer.insertAdjacentHTML("beforeend", faceTemplate(face));
        });
    }
});