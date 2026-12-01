const db = require('.../models');
const Genre = db.Genre;
const komik = db.Komik;

async function getAll(req, res) {
    try {
        const generes = await Genre.findAll();
        return res.status(200).json(generes);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

async function getById(req, res) {
    try {
        const {nama,deskripsi} = req.body;
        if(!nama){
            return res.status(400).json({
                message: "Nama genre wajib diisi." 
            });
            
        }

        const existingGenre = await Genre.findOne({ where: { nama } });
        if (existingGenre) {
            return res.status(400).json({
                message: "genre sudah ada." 
            });
        }

        const genre = await Genre.create({ nama, deskripsi });
        return res.status(201).json({message: "Genre berhasil dibuat.",data: genre});
    } catch (error) {
        return res.status(404).json({ message: "Genre tidak ditemukan." });
    }
    
    await genre.create({ nama, deskripsi });
    return res.status(201).json({ message: "Genre berhasil dibuat.", data: genre });