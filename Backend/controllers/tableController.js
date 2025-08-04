import { Table } from '../models/tableModel.js';

export const getTables = async (req, res) => {
    try {
        const tables = await Table.findAll();
        res.json({ success: true, tables });
    } catch (error) {
        console.error('Error fetching tables:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching tables',
            error: error.message
        });
    }
};

export const addTable = async (req, res) => {
    try {
        const { number, capacity } = req.body;
        
        if (!number || !capacity) {
            return res.status(400).json({
                success: false,
                message: 'Table number and capacity are required'
            });
        }
        
        const table = await Table.create({
            number,
            capacity
        });
        
        res.status(201).json({
            success: true,
            message: 'Table added successfully',
            table
        });
    } catch (error) {
        console.error('Error adding table:', error);
        res.status(500).json({
            success: false,
            message: 'Error adding table',
            error: error.message
        });
    }
};
