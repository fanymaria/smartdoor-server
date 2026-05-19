document.addEventListener("DOMContentLoaded", () => {
    const saveFaceBtn = document.querySelector("#saveFaceBtn");

    const twoStepAuth = document.querySelector("#twoStepAuth");
    const disableFace = document.querySelector("#disableFace");

    const faceRoomContainer = document.querySelector("#face-room-container");
    const showMoreRoomBtn = document.querySelector("#show-more-room");

    const faceLogContainer = document.querySelector("#face-log-container");
    const showMoreLogBtn = document.querySelector("#show-more-log");

    let roomLimit = 3;
    let logLimit = 3;

    const faceRooms = [
        {
            id: 1,
            room: "EMBEDDED 1",
        },
        {
            id: 2,
            room: "LAB IOT",
        },
        {
            id: 3,
            room: "RUANG SERVER",
        },
        {
            id: 4,
            room: "EMBEDDED 2",
        },
    ];

    const faceLogs = [
        {
            date: "2026-04-30 09:12",
            room: "EMBEDDED 1",
            result: "GRANTED",
            confidence: "98.7%",
        },
        {
            date: "2026-04-29 16:30",
            room: "LAB IOT",
            result: "GRANTED",
            confidence: "96.2%",
        },
        {
            date: "2026-04-28 08:45",
            room: "RUANG SERVER",
            result: "DENIED",
            confidence: "42.1%",
        },
        {
            date: "2026-04-27 10:11",
            room: "EMBEDDED 2",
            result: "GRANTED",
            confidence: "97.4%",
        },
    ];

    const formatDate = (dateStr) => {
        const date = new Date(dateStr);

        return date.toLocaleString("id-ID", {
            day: "2-digit",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const deleteRoomAccess = (roomId) => {
        showAlertConfirm({
            theme: "danger",
            title: "Sure for delete?",
            desc: "Are you sure you want to delete this room access?",
            link: "#",
            btn: "Delete",
            exec: () => {
                document.querySelector(`#room-access-${roomId}`)?.remove();

                showToast({
                    theme: "success",
                    title: "Success delete access",
                    desc: "Room access deleted dummy",
                });
            },
        });
    };

    window.deleteRoomAccess = deleteRoomAccess;

    const roomTemplate = (room) => {
        return `
            <div class="table-row d-flex py-2 py-md-2 justify-content-between align-items-center px-3"
                id="room-access-${room.id}">

                <span class="table-data text-center text-neutral-2">
                    ${room.room}
                </span>

                <div class="table-data d-flex justify-content-center">
                    <p class="hover-tool mb-0" data-hover="Delete Room Access"
                        onclick="deleteRoomAccess('${room.id}')">
                        <img src="/image/icon_delete.svg" alt="Delete" class="image pointer">
                    </p>
                </div>
            </div>
        `;
    };

    const faceLogTemplate = (log) => {
        const resultClass = log.result === "GRANTED"
            ? "text-success-1"
            : "text-danger-1";

        return `
            <div class="table-row d-flex py-2 py-md-2 justify-content-between align-items-center px-3">
                <span class="table-data text-center text-neutral-2">
                    ${formatDate(log.date)} WIB
                </span>

                <p class="table-data text-center text-neutral-2">
                    ${log.room}
                </p>

                <p class="table-data text-center ${resultClass}">
                    ${log.result}
                </p>

                <p class="table-data text-center text-neutral-2">
                    ${log.confidence}
                </p>
            </div>
        `;
    };

    const renderRooms = () => {
        const data = faceRooms.slice(0, roomLimit);

        if (!data.length) {
            faceRoomContainer.innerHTML = `
                <div class="text-center py-4 text-neutral-2">
                    No room access found
                </div>
            `;
            return;
        }

        faceRoomContainer.innerHTML = data.map(roomTemplate).join("");
    };

    const renderFaceLogs = () => {
        const data = faceLogs.slice(0, logLimit);

        if (!data.length) {
            faceLogContainer.innerHTML = `
                <div class="text-center py-4 text-neutral-2">
                    No face log history found
                </div>
            `;
            return;
        }

        faceLogContainer.innerHTML = data.map(faceLogTemplate).join("");
    };

    saveFaceBtn.addEventListener("click", () => {
        showToast({
            theme: "success",
            title: "Face Updated",
            desc: "Face detail updated dummy",
        });
    });

    twoStepAuth.addEventListener("change", () => {
        showToast({
            theme: "success",
            title: "Two Step Updated",
            desc: twoStepAuth.checked
                ? "Two Step Authentication Enabled"
                : "Two Step Authentication Disabled",
        });
    });

    disableFace.addEventListener("change", () => {
        showToast({
            theme: "success",
            title: "Face Status Updated",
            desc: disableFace.checked ? "Face Disabled" : "Face Enabled",
        });
    });

    showMoreRoomBtn.addEventListener("click", () => {
        roomLimit += 3;
        renderRooms();
    });

    showMoreLogBtn.addEventListener("click", () => {
        logLimit += 3;
        renderFaceLogs();
    });

    renderRooms();
    renderFaceLogs();

    if (typeof showFlashToast === "function") {
        showFlashToast();
    }
});