function pilihFile() {

    document.getElementById("pdfFile").click();

}

const input = document.getElementById("pdfFile");

const namaFile = document.getElementById("namaFile");

input.addEventListener("change", function () {

    if (input.files.length > 0) {
    document.getElementById("mergeBtn").disabled = false;
    // kode daftar file milik pengguna yang sudah ada
    let daftarFile = "";

    for (let i = 0; i < input.files.length; i++) {

        daftarFile += "📄 " + input.files[i].name + "<br>";

    }

    namaFile.innerHTML = daftarFile;

    document.getElementById("statusFile").innerHTML =
    "✅ " + input.files.length + " file berhasil dipilih";

}

});

function pilihSplitFile() {

    document.getElementById("splitFile").click();

}

const splitInput = document.getElementById("splitFile");
const splitNamaFile = document.getElementById("splitNamaFile");
const splitInfo = document.getElementById("splitInfo");

splitInput.addEventListener("change", function () {

    if (splitInput.files.length > 0) {

        splitNamaFile.innerHTML =
            "📄 " + splitInput.files[0].name;
         const file = splitInput.files[0];

        file.arrayBuffer().then(function(data) {

            const pdf = PDFLib.PDFDocument.load(data);

            pdf.then(function(document) {

                splitInfo.innerHTML =
                    "📑 PDF ini memiliki " +
                    document.getPageCount() +
                    " halaman.";

            });

        });

    }

});
const splitBtn = document.getElementById("splitBtn");

const splitStatus = document.getElementById("splitStatus");

splitBtn.addEventListener("click", async function () {

    if (splitInput.files.length === 0) {

        splitStatus.innerHTML = "⚠️ Pilih file PDF terlebih dahulu.";

        return;

    }

    const awal = Number(
        document.getElementById("halamanAwal").value
    );

    const akhir = Number(
        document.getElementById("halamanAkhir").value
    );

    if (!awal || !akhir) {

        splitStatus.innerHTML =
            "⚠️ Masukkan halaman awal dan halaman akhir.";

        return;

    }

    if (awal > akhir) {

        splitStatus.innerHTML =
            "⚠️ Halaman awal tidak boleh lebih besar.";

        return;

    }

    splitStatus.innerHTML =
        "⏳ Sedang memisahkan PDF...";

    const file = splitInput.files[0];

    const data = await file.arrayBuffer();

    const pdfAsli =
        await PDFLib.PDFDocument.load(data);

    const jumlahHalaman =
        pdfAsli.getPageCount();

    if (akhir > jumlahHalaman) {

        splitStatus.innerHTML =
            "⚠️ PDF hanya memiliki " +
            jumlahHalaman +
            " halaman.";

        return;

    }

    const pdfBaru =
        await PDFLib.PDFDocument.create();

    const nomorHalaman = [];

    for (
        let i = awal - 1;
        i <= akhir - 1;
        i++
    ) {

        nomorHalaman.push(i);

    }

    const halaman =
        await pdfBaru.copyPages(
            pdfAsli,
            nomorHalaman
        );

    halaman.forEach(function (page) {

        pdfBaru.addPage(page);

    });

    const hasil =
        await pdfBaru.save();

    const blob =
        new Blob(
            [hasil],
            { type: "application/pdf" }
        );

    const url =
        URL.createObjectURL(blob);

    const link =
        document.createElement("a");

    link.href = url;

    link.download = "Fatimah-Split-PDF.pdf";

    link.click();

    URL.revokeObjectURL(url);

    splitStatus.innerHTML =
        "✅ PDF berhasil dipisahkan!";
});

const mergeBtn = document.getElementById("mergeBtn");

mergeBtn.addEventListener("click", async function () {

    if (input.files.length < 2) {

        document.getElementById("statusFile").innerHTML =
            "⚠️ Pilih minimal 2 file PDF.";

        return;
    }

    document.getElementById("statusFile").innerHTML =
        "⏳ Sedang menggabungkan PDF...";

    const pdfGabungan = await PDFLib.PDFDocument.create();

    for (let i = 0; i < input.files.length; i++) {

        const file = input.files[i];

        const data = await file.arrayBuffer();

        const pdf = await PDFLib.PDFDocument.load(data);

        const halaman =
            await pdfGabungan.copyPages(
                pdf,
                pdf.getPageIndices()
            );

        halaman.forEach(function (page) {

            pdfGabungan.addPage(page);

        });

    }

    const hasil = await pdfGabungan.save();

    const blob = new Blob(
        [hasil],
        { type: "application/pdf" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "Fatimah-Merged-PDF.pdf";

    link.click();

    URL.revokeObjectURL(url);

    document.getElementById("statusFile").innerHTML =
        "✅ PDF berhasil digabungkan!";
});

function pilihCompressFile() {

    document.getElementById("compressFile").click();

}

const compressInput =
    document.getElementById("compressFile");

const compressNamaFile =
    document.getElementById("compressNamaFile");

compressInput.addEventListener("change", function () {

    if (compressInput.files.length > 0) {

        compressNamaFile.innerHTML =
            "📄 " + compressInput.files[0].name;

        const ukuran =
            compressInput.files[0].size;

        const ukuranMB =
            (ukuran / (1024 * 1024)).toFixed(2);

        document.getElementById("compressUkuran").innerHTML =
            "📦 Ukuran file: " + ukuranMB + " MB";

        document.getElementById("compressStatus").innerHTML =
            "✅ File siap dikompres.";

    }

});
const targetUkuran =
    document.getElementById("targetUkuran");

const compressBtn =
    document.getElementById("compressBtn");

const compressHasil =
    document.getElementById("compressHasil");

compressBtn.addEventListener("click", async function () {

    if (compressInput.files.length === 0) {

        compressHasil.innerHTML =
            "⚠️ Pilih file PDF terlebih dahulu.";

        return;
    }

    if (!targetUkuran.value) {

        compressHasil.innerHTML =
            "⚠️ Masukkan target ukuran PDF.";

        return;
    }

    const targetMB =
        Number(targetUkuran.value);

    const ukuranAsli =
        compressInput.files[0].size /
        (1024 * 1024);

    if (targetMB >= ukuranAsli) {

        compressHasil.innerHTML =
            "⚠️ Target harus lebih kecil dari ukuran asli.";

        return;
    }

    compressHasil.innerHTML =
        "⏳ Sedang memproses PDF...";

const file = compressInput.files[0];

const data = await file.arrayBuffer();

const pdf = await PDFLib.PDFDocument.load(data);

const hasil = await pdf.save();

const ukuranHasil =
    hasil.length / (1024 * 1024);

const blob =
    new Blob(
        [hasil],
        { type: "application/pdf" }
    );

const url =
    URL.createObjectURL(blob);

const link =
    document.createElement("a");

link.href = url;

link.download = "Fatimah-Compressed-PDF.pdf";

link.click();

URL.revokeObjectURL(url);

const pengurangan =
    ((ukuranAsli - ukuranHasil) /
    ukuranAsli) * 100;

compressHasil.innerHTML =
    "✅ Proses selesai!<br><br>" +

    "📦 Ukuran asli: " +
    ukuranAsli.toFixed(2) +
    " MB<br>" +

    "🗜️ Ukuran hasil: " +
    ukuranHasil.toFixed(2) +
    " MB<br>" +

    "📉 Pengurangan: " +
    pengurangan.toFixed(1) +
    "%";
});