document.addEventListener("DOMContentLoaded", () => {
    const showMoreBtn = document.querySelector("#show-more");
    const searchInput = document.querySelector("#search");
    const searchBtn = document.querySelector("#search-btn");
    const dataContainer = document.querySelector(".data-container");
    const faceStatus = document.querySelectorAll(".card-status");

    let viewState = "UNPAIR";
    let limit = 5;

    const dummyFaces = [
        {
            id: 1,
            face_id: "face_001",
            createdAt: "2026-04-30T10:20:00",
            status: "UNPAIR",
            user: null,
        },
        {
            id: 2,
            face_id: "face_002",
            createdAt: "2026-04-29T14:10:00",
            status: "PAIR",
            user: { username: "evan" },
        },
        {
            id: 3,
            face_id: "face_003",
            createdAt: "2026-04-28T09:00:00",
            status: "PAIR",
            user: { username: "siska" },
        },
        {
            id: 4,
            face_id: "face_004",
            createdAt: "2026-04-27T18:30:00",
            status: "UNPAIR",
            user: null,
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

    const deleteHandler = (faceId) => {
        showAlertConfirm({
            theme: "danger",
            title: "Sure for delete?",
            desc: `Are you sure you want to delete this face ${faceId}`,
            link: "#",
            btn: "Delete",
            exec: () => {
                document.querySelector(`#action-${faceId}`)?.remove();

                showToast({
                    theme: "success",
                    title: "Success delete face",
                    desc: "Successfully delete face dummy",
                });
            },
        });
    };

    window.deleteHandler = deleteHandler;

    const toggleFaceHandler = (faceId, currentStatus) => {
        // TAMBAHKAN BARIS INI UNTUK TESTING
        console.log("Tombol diklik! Face ID:", faceId, "Status:", currentStatus);

        if (currentStatus === "UNPAIR") {
            window.location.href = `/dashboard/face-access/pair/${faceId}`;
        } else {
            showToast({
                theme: "success",
                title: "Success Unpair",
                desc: `${faceId} has been successfully unpaired.`,
            });
        }
    };

    window.toggleFaceHandler = toggleFaceHandler;

    const faceTemplate = (data) => {
        // Logika untuk menentukan isi Kolom Action berdasarkan status PAIR/UNPAIR
        const actionContent = data.status === "PAIR" 
            ? `
                <div class="table-data d-flex justify-content-center">
                    <p class="hover-tool" data-hover="Delete Face"
                        onclick="deleteHandler('${data.face_id}')">
                        <img src="/image/icon_delete.svg" alt="Delete" class="image pointer me-2">
                    </p>
                    <a class="hover-tool"
                        data-hover="Detail Face"
                        href="/dashboard/face-access/detail/${data.face_id}">
                        <img src="/image/icon_info.svg" alt="Info" class="image pointer">
                    </a>
                </div>
              `
            : `
                <div class="table-data d-flex justify-content-center">
                    <a href="#" class="text-danger fw-normal text-decoration-none pointer" 
                       onclick="deleteHandler('${data.face_id}')">
                        Delete
                    </a>
                </div>
              `;

        // Logika untuk menentukan teks di kolom ujung kanan (Pair/Unpair)
        const pairStatusContent = data.status === "PAIR"
            ? `Unpair`
            : `Pair to User`;

        // Logika untuk warna teks kolom ujung kanan (Biru untuk Pair to User, hijau/abu-abu bawaan untuk Unpair)
        const pairStatusClass = data.status === "PAIR"
            ? `text-blue-3` // Kelas warna untuk teks "Unpair" di gambar 2
            : `text-primary`; // Kelas warna biru untuk teks "Pair to User" di gambar 1

        return `
            <div class="table-row d-flex py-2 py-md-2 justify-content-between px-3 card--list-item align-items-center"
                id="action-${data.face_id}" data-id="${data.id}">

                <span class="table-data text-center text-neutral-2">
                    ${data.face_id}
                    ${data.user ? `<br>${data.user.username}` : ""}
                </span>

                <p class="table-data text-center text-neutral-2">
                    ${formatDate(data.createdAt)} WIB
                </p>

                ${actionContent}

                <p class="table-data pointer text-center ${pairStatusClass}"
                    onclick="toggleFaceHandler('${data.face_id}', '${data.status}')">
                    ${pairStatusContent}
                </p>
            </div>
        `;
    };

    const renderFaceList = () => {
        const keyword = searchInput.value.toLowerCase();

        const filteredFaces = dummyFaces
            .filter((face) => face.status === viewState)
            .filter((face) => {
                const username = face.user?.username || "";
                return `${face.face_id} ${username}`.toLowerCase().includes(keyword);
            })
            .slice(0, limit);

        dataContainer.innerHTML = "";

        if (!filteredFaces.length) {
            dataContainer.innerHTML = `
                <div class="text-center py-4 text-neutral-2">
                    Face list kosong
                </div>
            `;
            return;
        }

        filteredFaces.forEach((face) => {
            dataContainer.insertAdjacentHTML("beforeend", faceTemplate(face));
        });
    };

    faceStatus.forEach((status) => {
        status.addEventListener("click", () => {
            faceStatus.forEach((item) => item.classList.remove("card-active"));
            status.classList.add("card-active");

            viewState = status.getAttribute("data-status");
            limit = 5;

            renderFaceList();
        });
    });

    searchBtn.addEventListener("click", (e) => {
        e.preventDefault();
        renderFaceList();
    });

    searchInput.addEventListener("keyup", () => {
        renderFaceList();
    });

    showMoreBtn.addEventListener("click", () => {
        limit += 5;
        renderFaceList();
    });

    renderFaceList();

    if (typeof showFlashToast === "function") {
        showFlashToast();
    }
});