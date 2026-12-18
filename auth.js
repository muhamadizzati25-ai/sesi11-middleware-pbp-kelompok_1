
module.exports = (req, res, next) => {
    // Mengambil token dari Header
    const token = req.headers.token;

    // Memeriksa token
    if (token !== 'admin123') {
        return res.status(403).json({
            status: 'error',
            message: 'Akses ditolak. Token tidak valid.'
        });
    }

    // Jika token benar, lanjutkan ke proses berikutnya
    next();
};
