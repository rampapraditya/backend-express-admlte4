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
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(422).json({
            success: false,
            message: "Validation error",
            errors: errors.array(),
        });
    }

    try {
        const category = await prisma.kategori.create({
            data: {
                namakategori: req.body.namakategori,
            },
        });

        res.status(201).send({
            success: true,
            message: "Category created successfully",
            data: category,
        });

    } catch (error) {
        res.status(500).send({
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
            return res.status(404).send({
                success: false,
                message: "Category not found",
            });
        }

        res.status(200).send({
            success: true,
            message: `Get category By ID : ${id}`,
            data: category,
        });

    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Internal server error",
        });
    }
};

const updateCategory = async (req, res) => {
    const { id } = req.params;

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(422).json({
            success: false,
            message: "Validation error",
            errors: errors.array(),
        });
    }

    try {
        const category = await prisma.kategori.update({
            where: {
                idkategori: id,
            },
            data: {
                namakategori: req.body.namakategori,
            },
        });

        res.status(200).send({
            success: true,
            message: 'Category updated successfully',
            data: category,
        });

    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Internal server error",
        });
    }
};

const deleteCategory = async (req, res) => {
    const { id } = req.params;

    try {
        await prisma.kategori.delete({
            where: {
                idkategori: id,
            },
        });

        res.status(200).send({
            success: true,
            message: 'Category deleted successfully',
        });

    } catch (error) {
        res.status(500).send({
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
