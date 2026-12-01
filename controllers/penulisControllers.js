const db = require('.../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const penulis = db.Penulis;
async function registerPenulis(req, res) {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ 
                message: "Name, email, and password wajib diisi." });    