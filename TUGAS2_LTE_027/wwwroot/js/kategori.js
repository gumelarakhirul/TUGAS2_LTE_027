$(function () {
    let tbl = $("#tblKategori").DataTable();
    loadData();

    function loadData() {
        tbl.clear();
        let data = JSON.parse(localStorage.getItem("kategori")) || [];
        data.forEach((item, i) => {
            tbl.row.add([
                item.Tipe,
                item.Nama,
                item.Deskripsi,
                item.Status,
                `<button class="btn btn-warning btn-sm edit" data-id="${i}"><i class="fas fa-edit"></i></button>
                 <button class="btn btn-danger btn-sm delete" data-id="${i}"><i class="fas fa-trash"></i></button>`
            ]);
        });
        tbl.draw();
    }

    $("#formKategori").submit(function (e) {
        e.preventDefault();
        let data = JSON.parse(localStorage.getItem("kategori")) || [];
        let obj = {
            Tipe: $("#tipe").val(),
            Nama: $("#nama").val(),
            Deskripsi: $("#deskripsi").val(),
            Status: $("#status").val()
        };
        let idx = $("#kategoriIndex").val();
        if (idx === "") data.push(obj); else data[idx] = obj;
        localStorage.setItem("kategori", JSON.stringify(data));
        $("#modalKategori").modal("hide");
        $("#formKategori")[0].reset();
        $("#kategoriIndex").val("");
        loadData();
    });

    $("#tblKategori").on("click", ".edit", function () {
        let id = $(this).data("id");
        let data = JSON.parse(localStorage.getItem("kategori")) || [];
        let obj = data[id];
        $("#kategoriIndex").val(id);
        $("#tipe").val(obj.Tipe);
        $("#nama").val(obj.Nama);
        $("#deskripsi").val(obj.Deskripsi);
        $("#status").val(obj.Status);
        $("#modalKategori").modal("show");
    });

    $("#tblKategori").on("click", ".delete", function () {
        if (!confirm("Yakin hapus?")) return;
        let id = $(this).data("id");
        let data = JSON.parse(localStorage.getItem("kategori")) || [];
        data.splice(id, 1);
        localStorage.setItem("kategori", JSON.stringify(data));
        loadData();
    });
});
