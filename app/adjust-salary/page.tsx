"use client";

import Breadcrumbs from "@/components/Breadcrumbs";
import { useNotify } from "@/components/NotifyProvider";
import { useEffect, useState } from "react";
import {
    Typography, Button, Paper, TextField, MenuItem, Select,
    FormControl, InputLabel, Alert, CircularProgress
} from "@mui/material";
import axiosClient from "@/lib/axiosClient";
import axios from "axios";

interface Department {
    id: number;
    name: string;
}

export default function SalaryAdjustmentPage() {
    const [departments, setDepartments] = useState<Department[]>([]);
    const [departmentId, setDepartmentId] = useState<number>(0);
    const [performanceScore, setPerformanceScore] = useState<number>(0);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const { notify } = useNotify();

    const fetchDepartments = async () => {
        const res = await axiosClient.get("/departments");
        setDepartments(res.data);
    };

    useEffect(() => {
        fetchDepartments();
    }, []);

    const handleAdjustSalary = async () => {
        setLoading(true);
        setMessage(null);
        setError(null);
        try {
            await axiosClient.post("/employees/adjust-salary", {
                departmentId,
                performanceScore
            });
            notify("Salary adjustment completed successfully.", "success");
        } catch (e: unknown) {
            if (axios.isAxiosError(e)) {
                // Now TS knows 'e' has response and data
                notify(e.response?.data?.message || "Error adjusting salaries", "error");
            } else {
                // Fallback for unknown error shape
                notify("Error adjusting salaries", "error");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <Paper sx={{ p: 2 }}>
            <Breadcrumbs />
            <Typography variant="h4" gutterBottom>Adjust Salaries</Typography>

            <FormControl fullWidth sx={{ marginBottom: 2 }}>
                <InputLabel>Department</InputLabel>
                <Select
                    value={departmentId}
                    onChange={(e) => setDepartmentId(Number(e.target.value))}
                >
                    {departments.map((dept) => (
                        <MenuItem key={dept.id} value={dept.id}>
                            {dept.name}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>

            <TextField
                type="number"
                fullWidth
                label="Performance Score (0-100)"
                value={performanceScore}
                onChange={(e) => setPerformanceScore(Number(e.target.value))}
                sx={{ marginBottom: 2 }}
            />

            <Button
                variant="contained"
                onClick={handleAdjustSalary}
                disabled={loading || !departmentId}
            >
                {loading ? <CircularProgress size={24} /> : "Adjust Salaries"}
            </Button>

            {message && <Alert severity="success" sx={{ marginTop: 2 }}>{message}</Alert>}
            {error && <Alert severity="error" sx={{ marginTop: 2 }}>{error}</Alert>}
        </Paper>
    );
}