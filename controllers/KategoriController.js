const express = require("express");
const prisma = require("../prisma/client");
const { validationResult } = require("express-validator");

const findCategories = async (req, res) => {
    try {
        const categories = await prisma.kategori.findMany({
            select: {
                idkategori: true,
                namakategori: true,
                createdAt: true,
                updatedAt: true,
            },
            orderBy: {
                createdAt: "desc"
            },
        });

        res.status(200).send({
            success: true,
            message: "Get all categories successfully",
            data: categories,
        });

    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Internal server error",
        });
    }
};

const createCategory = async (req, res) => {
    // 1. Cek validasi input dari express-validator
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(422).json({
            success: false,
            message: "Validation error",
            errors: errors.array(),
        });
    }

    try {
        // 2. Ambil data 'nama' yang dikirim dari form React
        const { nama } = req.body;

        // 3. Simpan ke database (idkategori, created_at, dan updated_at diisi otomatis oleh Prisma)
        const category = await prisma.kategori.create({
            data: {
                namakategori: nama,
            },
        });

        // 4. Berikan respons sukses ke frontend
        return res.status(201).json({
            success: true,
            message: "Kategori berhasil ditambahkan",
            data: category,
        });

    } catch (error) {
        console.error("Prisma Error:", error); 
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

const findCategoryById = async (req, res) => {
    const { id } = req.params;
    try {
        const category = await prisma.kategori.findUnique({
            where: {
                idkategori: id,
            },
            select: {
                idkategori: true,
                namakategori: true,
                createdAt: true,
                updatedAt: true,
            },
        });

        if (!category) {
            // Ditambahkan 'return' dan diganti menjadi '.json()'
            return res.status(404).json({
                success: false,
                message: "Category not found",
            });
        }

        // Diganti menjadi '.json()' agar konsisten dengan API lainnya
        return res.status(200).json({
            success: true,
            message: `Get category By ID : ${id}`,
            data: category,
        });

    } catch (error) {
        console.error("Prisma Error:", error); // Bagus untuk debugging di terminal backend
        
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


const updateCategory = async (req, res) => {
    // 1. Cek validasi input dari express-validator (jika Anda memakainya)
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(422).json({
            success: false,
            message: "Validation error",
            errors: errors.array(),
        });
    }

    const { id } = req.params; // Ambil ID dari URL (misal: /api/category/:id)
    const { nama } = req.body; // Ambil nama baru dari form React

    try {
        // 2. Lakukan update data ke database menggunakan Prisma
        const updatedCategory = await prisma.kategori.update({
            where: {
                idkategori: id,
            },
            data: {
                namakategori: nama, // Petakan 'nama' ke kolom 'namakategori'
            },
        });

        // 3. Kembalikan respons sukses dalam format JSON
        return res.status(200).json({
            success: true,
            message: "Category updated successfully",
            data: updatedCategory,
        });

    } catch (error) {
        console.error("Prisma Update Error:", error);

        // Tangani error jika ID yang dicari tidak ditemukan di database (Prisma error code P2025)
        if (error.code === 'P2025') {
            return res.status(404).json({
                success: false,
                message: "Category not found for update",
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


const deleteCategory = async (req, res) => {
    const { id } = req.params; // Ambil ID dari URL (misal: /api/category/:id)

    try {
        // Lakukan penghapusan data di database menggunakan Prisma
        await prisma.kategori.delete({
            where: {
                idkategori: id,
            },
        });

        // Kembalikan respons sukses
        return res.status(200).json({
            success: true,
            message: "Category deleted successfully",
        });

    } catch (error) {
        console.error("Prisma Delete Error:", error);

        // Tangani error jika ID yang ingin dihapus tidak ditemukan (Prisma error code P2025)
        if (error.code === 'P2025') {
            return res.status(404).json({
                success: false,
                message: "Category not found or already deleted",
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


module.exports = { 
    findCategories, 
    createCategory, 
    findCategoryById, 
    updateCategory, 
    deleteCategory 
};
