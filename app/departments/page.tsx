"use client";

import Breadcrumbs from "@/components/Breadcrumbs";
import { useNotify } from "@/components/NotifyProvider";
import { useEffect, useState } from "react";
import {
    Typography, Button, Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper, Dialog, DialogTitle, DialogContent,
    DialogActions, TextField
} from "@mui/material";
import axiosClient from "@/lib/axiosClient";
import ConfirmDialog from "@/components/ConfirmDialog";
import axios from "axios";

interface Department {
    id: number;
    name: string;
    code: string;
}

export default function DepartmentsPage() {
    const [departments, setDepartments] = useState<Department[]>([]);
    const [openForm, setOpenForm] = useState(false);
    const [editing, setEditing] = useState<Department | null>(null);
    const [formData, setFormData] = useState({ name: "", code: "" });
    const [confirmDelete, setConfirmDelete] = useState<{ open: boolean; id?: number }>({ open: false });
    const { notify } = useNotify();
    const [saving, setSaving] = useState(false);

    const fetchDepartments = async () => {
        const res = await axiosClient.get("/departments");
        setDepartments(res.data);
    };

    useEffect(() => {
        fetchDepartments();
    }, []);

    const handleSave = async () => {
        setSaving(true);
        try {
            if (editing) {
                await axiosClient.put(`/departments/${editing.id}`, formData);
            } else {
                await axiosClient.post("/departments", formData);
            }
            setOpenForm(false);
            setEditing(null);
            setFormData({ name: "", code: "" });
            await fetchDepartments();
            notify(editing ? "Department updated" : "Department created", "success");
        } catch (e:unknown) {
            if (axios.isAxiosError(e)) {
                // Now TS knows 'e' has response and data
                notify(e.response?.data?.message || "Failed to save Department", "error");
            } else {
                // Fallback for unknown error shape
                notify("Failed to save Department", "error");
            }
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id?: number) => {
        if (!id) return;
        try {
            await axiosClient.delete(`/departments/${id}?force=true`);
            notify("Department deleted", "success");
            setConfirmDelete({ open: false });
            await fetchDepartments();
        } catch (e: unknown) {
            if (axios.isAxiosError(e)) {
                // Now TS knows 'e' has response and data
                notify(e.response?.data?.message || "Failed to delete department", "error");
            } else {
                // Fallback for unknown error shape
                notify("Failed to delete department", "error");
            }
        }
    };

    return (
        <div>
            <Breadcrumbs />
            <Typography variant="h4" gutterBottom>Departments</Typography>
            <Button variant="contained" onClick={() => setOpenForm(true)}>Add Department</Button>

            <TableContainer component={Paper} sx={{ marginTop: 2 }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Name</TableCell>
                            <TableCell>Code</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {departments.map((dept) => (
                            <TableRow key={dept.id}>
                                <TableCell>{dept.id}</TableCell>
                                <TableCell>{dept.name}</TableCell>
                                <TableCell>{dept.code}</TableCell>
                                <TableCell>
                                    <Button onClick={() => { setEditing(dept); setFormData({ name: dept.name, code: dept.code }); setOpenForm(true); }}>Edit</Button>
                                    <Button color="error" onClick={() => setConfirmDelete({ open: true, id: dept.id })}>Delete</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Form Dialog */}
            <Dialog open={openForm} onClose={() => setOpenForm(false)}>
                <DialogTitle>{editing ? "Edit Department" : "Add Department"}</DialogTitle>
                <DialogContent>
                    <TextField
                        fullWidth
                        label="Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        sx={{ marginBottom: 2 }}
                    />
                    <TextField
                        fullWidth
                        label="Code"
                        value={formData.code}
                        onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    />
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
                title="Delete Department?"
                content="This will delete the department and all associated employees. Are you sure?"
                onClose={() => setConfirmDelete({ open: false })}
                onConfirm={() => handleDelete(confirmDelete.id)}
            />
        </div>
    );
}