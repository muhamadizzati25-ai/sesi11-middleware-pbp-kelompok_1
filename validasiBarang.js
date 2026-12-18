
module.exports = (req, res, next) => {
    const { nama_barang, jenis_barang, berat } = req.body;

    if (
        !nama_barang ||
        !jenis_barang ||
        berat === undefined ||
        berat === null ||
        berat === ''
    ) {
        return res.status(400).json({
            status: 'error',
            message: 'Nama barang, jenis barang, dan berat wajib diisi'
        });
    }

    if (isNaN(Number(berat)) || Number(berat) <= 0) {
        return res.status(400).json({
            status: 'error',
            message: 'Berat barang harus berupa angka lebih dari 0'
        });
    }

    next();
};
