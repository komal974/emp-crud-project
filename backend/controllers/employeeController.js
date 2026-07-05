const pool = require("../config/db");

exports.getEmployees = async (req, res) => {

    try {

        const result = await pool.query(
            "SELECT * FROM employees ORDER BY id"
        );

        res.json(result.rows);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};


exports.getEmployee = async (req, res) => {

    const { id } = req.params;

    try {

        const result = await pool.query(
            "SELECT * FROM employees WHERE id=$1",
            [id]
        );

        res.json(result.rows[0]);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

exports.createEmployee = async (req, res) => {

    const { name, email, department } = req.body;

    try {

        const result = await pool.query(
            `INSERT INTO employees(name,email,department)
            VALUES($1,$2,$3)
            RETURNING *`,
            [name, email, department]
        );

        res.status(201).json(result.rows[0]);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

exports.updateEmployee = async (req, res) => {

    const { id } = req.params;
    const { name, email, department } = req.body;

    try {

        const result = await pool.query(
            `UPDATE employees
             SET name=$1,email=$2,department=$3
             WHERE id=$4
             RETURNING *`,
            [name, email, department, id]
        );

        res.json(result.rows[0]);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

exports.deleteEmployee = async (req, res) => {

    const { id } = req.params;

    try {

        await pool.query(
            "DELETE FROM employees WHERE id=$1",
            [id]
        );

        res.json({
            message: "Employee Deleted"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};