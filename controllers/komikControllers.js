const db = require('.../models');
const komik = db.Komik;
const penulis = db.Penulis;
const Genre = db.Genre;

async function getAll(req, res) {
    try {
        const komiks = await komik.findAll({
            include: [  
                { model: penulis ,
                    as: "penulis", 
                    attributes: ["id", "name", "email"]
                },
                { 
                    model: Genre,
                    as: "genres",
                    through: { attributes: [] },
                },
            ]
        });
        return res.status(200).json(komiks);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: error.message });
    }
}

async function getById(req, res) {
    try {
        const{judul,sinopsis,tahun_terbit,penulis_id,genre_ids} = req.body;
        const penulis = await penulis.findByPk(penulis_id);
        if(genre_ids){
            const parsedGenreIds = Array.isArray(genre_ids) ? genre_ids : JSON.parse(genre_ids);
            
            const komik.setGenre(genres);
        }
