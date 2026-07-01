// startLoader();
const form = document.querySelector("form");
const faceIdContainer = document.querySelector(".face-id");
const faceId = faceIdContainer.getAttribute("data-face") || "FACE_001";
const faceIcon = document.querySelector(".face-icon");
const faceLogs = document.querySelector(".log-container");
const saveBtn = document.querySelector("#save-change");
const loadMoreBtn = document.querySelector("#load-more");
const authTypeForm = document.querySelector("#auth-type");
const formFaceName = form.faceName;

// DUMMY DATA SETUP ============================================
const dummyFaceInfo = {
    info: {
        face_id: faceId,
        face_name: "Wajah Utama Saya",
        isTwoStepAuth: true
    }
};

const dummyFaceLogs = [
    { id: 1, createdAt: "2026-05-26T08:30:00", room: { name: "Ruang Server" }, isSuccess: true },
    { id: 2, createdAt: "2026-05-25T17:45:00", room: { name: "Pintu Utama" }, isSuccess: false },
    { id: 3, createdAt: "2026-05-25T08:15:00", room: { name: "Pintu Utama" }, isSuccess: true }
];

const dummyMoreLogs = [
    { id: 4, createdAt: "2026-05-24T18:00:00", room: { name: "Ruang Rapat" }, isSuccess: true },
    { id: 5, createdAt: "2026-05-24T07:50:00", room: { name: "Pintu Utama" }, isSuccess: true }
];
// =============================================================

// Fungsi format tanggal sederhana karena ini dummy
const days = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleString("id-ID", { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute:'2-digit' });
};

const logsTemplate = ({ createdAt, name, number, id, status }) => {
    return `
    <div class="log-info row p-2" data-cursor=${id}>
        <div class="col-3">
            <p class="fw-bold text-neutral-2">${number}</p>
        </div>
        <div class="col-3">
            <p class="fw-bold text-neutral-2">${name}</p>
        </div>
        <div class="col-3">
            <p class="fw-bold text-neutral-2">${days(createdAt)} WIB</p>
        </div>
        <div class="col-3">
            <p class="fw-bold text-neutral-2 ${status === 'Success' ? 'text-success' : 'text-danger'}">${status}</p>
        </div>
    </div>
    `;
};

// INFO: Basic Info Loader
const basicInfoLoader = (data) => {
    const { face_id, face_name, isTwoStepAuth } = data.info; 
    
    document.querySelector("#face-id-input").value = face_id;
    form.faceName.value = face_name;
    authTypeForm.checked = isTwoStepAuth;
};

// EKSEKUSI DUMMY: Load Basic Info
basicInfoLoader(dummyFaceInfo);

// INFO: Fetch logs data
const faceLogsLoader = (data) => {
    let number = document.querySelectorAll(".log-info").length + 1;
    data.forEach((log) => {
        const {
            createdAt,
            room: { name },
            id,
            isSuccess,
        } = log;
        const status = isSuccess ? "Success" : "Failed";
        faceLogs.insertAdjacentHTML(
            "beforeend",
            logsTemplate({ createdAt, name, number, id, status })
        );
        number++;
    });
};

const faceLogsLoaderMore = (data) => {
    let number = document.querySelectorAll(".log-info").length + 1;
    if (data.length === 0) {
        if(typeof showAlert === "function") {
            showAlert({ theme: "warning", title: "Data already load", desc: "You have loaded all the data" });
        } else {
            alert("Semua data sudah dimuat.");
        }
        return;
    }
    data.forEach((log) => {
        const {
            createdAt,
            room: { name },
            id,
            isSuccess,
        } = log;
        const status = isSuccess ? "Success" : "Failed";
        faceLogs.insertAdjacentHTML(
            "beforeend",
            logsTemplate({ createdAt, name, id, number, status })
        );
        number++;
    });
};

// EKSEKUSI DUMMY: Load Logs
faceLogsLoader(dummyFaceLogs);

loadMoreBtn.addEventListener("click", () => {
    // EKSEKUSI DUMMY: Load More Logs
    faceLogsLoaderMore(dummyMoreLogs);
    
    // Kosongkan dummyMoreLogs agar jika diklik lagi memunculkan notif "Data already load"
    dummyMoreLogs.length = 0; 
});

// INFO: Change face info
saveBtn.addEventListener("click", (e) => {
    e.preventDefault(); // Mencegah form refresh
    const faceName = formFaceName.value;
    const isTwoStepAuth = String(authTypeForm.checked);
    
    // EKSEKUSI DUMMY: Simulasi Save Berhasil
    if(typeof showToast === "function") {
        showToast({ theme: "success", title: "Success", desc: "Data wajah berhasil diupdate! (Dummy)" });
    } else {
        alert("Data wajah berhasil diupdate! (Dummy)");
    }
    
    faceIdContainer.textContent = `${faceName} | Details`;
});