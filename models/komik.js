module.exports = (sequelize, DataTypes) => {
    const Komik = sequelize.define('Komik', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false
        },
        judul: {
            type: DataTypes.STRING,
            allowNull: false
        },
        sinopsis: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        tahun_terbit: {
            type: DataTypes.STRING,
            allowNull: true
        },
        penulis_id: {
            type: DataTypes.STRING,
            allowNull: false  ,   
            
            
        },
        {
            tableName: 'komiks',
            timestamps: true
        }
    });
    komik.associate = (models) => {
        komik.belongsToMany(models.penulis, {
            foreignKey: 'penulis_id',
            as: 'penulis'
        });
        komik.belongsToMany(models.Genre, {
            through: 'Komik_genre',
            foreignKey: 'komik_id',
            otherKey: 'genre_id',
            as: 'genres'
        });
    };
    return Komik;

}  


   