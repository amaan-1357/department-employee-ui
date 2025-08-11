"use client";

import Breadcrumbs from "@/components/Breadcrumbs";
import { useNotify } from "@/components/NotifyProvider";
import { useEffect, useState } from "react";
import {
    Typography, Button, Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper, Dialog, DialogTitle, DialogContent,
    DialogActions, TextField, MenuItem, Select, FormControl, InputLabel
} from "@mui/material";
import axiosClient from "@/lib/axiosClient";
import ConfirmDialog from "@/components/ConfirmDialog";

interface Employee {
    id: number;
    name: string;
    email: string;
    salary: number;
    departmentId: number;
    joiningDate: string;
}

interface Department {
    id: number;
    name: string;
}

export default function EmployeesPage() {
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [departments, setDepartments] = useState<Department[]>([]);
    const [openForm, setOpenForm] = useState(false);
    const [editing, setEditing] = useState<Employee | null>(null);
    const [formData, setFormData] = useState({name: "", email: "", salary: 0, departmentId: 0, joiningDate: ""});
    const [confirmDelete, setConfirmDelete] = useState<{ open: boolean; id?: number }>({open: false});
    const {notify} = useNotify();
    const [saving, setSaving] = useState(false);

    const fetchEmployees = async () => {
        const res = await axiosClient.get("/employees");
        setEmployees(res.data);
    };

    const fetchDepartments = async () => {
        const res = await axiosClient.get("/departments");
        setDepartments(res.data);
    };

    useEffect(() => {
        fetchEmployees();
        fetchDepartments();
    }, []);

    const handleSave = async () => {
        try {
            if (editing) {
                await axiosClient.put(`/employees/${editing.id}`, formData);
            } else {
                await axiosClient.post("/employees", formData);
            }
            setSaving(true);
            setOpenForm(false);
            setEditing(null);
            setFormData({name: "", email: "", salary: 0, departmentId: 0});
            await fetchEmployees();
            notify(editing ? "Employee updated" : "Employee created", "success");
        } catch (e: any) {
            notify(e.response?.data?.message || "Failed to save employee", "error");
        } finally {
            setSaving(false);
        }
    };


    const handleDelete = async (id?: number) => {
        if (!id) return;
        try {
            await axiosClient.delete(`/employees/${id}`);
            notify("Employee deleted", "success");
            setConfirmDelete({open: false});
            await fetchEmployees();
        } catch (err: any) {
            notify(err.response?.data?.message || "Failed to delete Employee", "error");

        }
    };

    return (
        <div>
            <Breadcrumbs/>
            <Typography variant="h4" gutterBottom>Employees</Typography>
            <Button variant="contained" onClick={() => setOpenForm(true)}>Add Employee</Button>

            <TableContainer component={Paper} sx={{marginTop: 2}}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Name</TableCell>
                            <TableCell>Email</TableCell>
                            <TableCell>Salary</TableCell>
                            <TableCell>Department</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {employees.map((emp) => (
                            <TableRow key={emp.id}>
                                <TableCell>{emp.id}</TableCell>
                                <TableCell>{emp.name}</TableCell>
                                <TableCell>{emp.email}</TableCell>
                                <TableCell>{emp.salary}</TableCell>
                                <TableCell>{departments.find(d => d.id === emp.departmentId)?.name || "N/A"}</TableCell>
                                <TableCell>
                                    <Button onClick={() => {
                                        setEditing(emp);
                                        setFormData({
                                            name: emp.name,
                                            email: emp.email,
                                            salary: emp.salary,
                                            departmentId: emp.departmentId,
                                            joiningDate: emp.joiningDate ? emp.joiningDate.split('T')[0] : ""
                                        });
                                        setOpenForm(true);
                                    }}>Edit</Button>
                                    <Button color="error" onClick={() => setConfirmDelete({
                                        open: true,
                                        id: emp.id
                                    })}>Delete</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Form Dialog */}
            <Dialog open={openForm} onClose={() => setOpenForm(false)}>
                <DialogTitle>{editing ? "Edit Employee" : "Add Employee"}</DialogTitle>
                <DialogContent>
                    <TextField
                        fullWidth
                        label="Name"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        sx={{marginBottom: 2}}
                    />
                    <TextField
                        fullWidth
                        label="Email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        sx={{marginBottom: 2}}
                    />
                    <TextField
                        type="number"
                        fullWidth
                        label="Salary"
                        value={formData.salary}
                        onChange={(e) => setFormData({...formData, salary: Number(e.target.value)})}
                        sx={{marginBottom: 2}}
                    />
                    <TextField
                        fullWidth
                        label="Joining Date"
                        type="date"
                        value={formData.joiningDate}
                        onChange={(e) => setFormData({...formData, joiningDate: e.target.value})}
                        InputLabelProps={{ shrink: true }}
                        sx={{ marginBottom: 2 }}
                    />
                    <FormControl fullWidth>
                        <InputLabel>Department</InputLabel>
                        <Select
                            value={formData.departmentId}
                            onChange={(e) => setFormData({...formData, departmentId: Number(e.target.value)})}
                        >
                            {departments.map((dept) => (
                                <MenuItem key={dept.id} value={dept.id}>
                                    {dept.name}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenForm(false)}>Cancel</Button>
                    <Button variant="contained" onClick={handleSave} disabled={saving}>
                        {saving ? "Saving..." : "Save"}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Confirm Delete */}
            <ConfirmDialog
                open={confirmDelete.open}
                title="Delete Employee?"
                content="This will permanently remove the employee. Are you sure?"
                onClose={() => setConfirmDelete({open: false})}
                onConfirm={() => handleDelete(confirmDelete.id)}
            />
        </div>
    );
}