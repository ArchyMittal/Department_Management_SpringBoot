package com.example.crudapp.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.example.crudapp.model.Department;

@Service
public class DepartmentService {

    private List<Department> departments = new ArrayList<>();

    // CREATE
    public Department addDepartment(Department department) {
        departments.add(department);
        return department;
    }

    // READ
    public List<Department> getAllDepartments() {
        return departments;
    }

    // UPDATE
    public Department updateDepartment(int id, Department updatedDepartment) {
        for (Department d : departments) {
            if (d.getId() == id) {
                d.setDepartmentName(updatedDepartment.getDepartmentName());
                d.setLocation(updatedDepartment.getLocation());
                return d;
            }
        }
        return null;
    }

    // DELETE
    public String deleteDepartment(int id) {
        departments.removeIf(d -> d.getId() == id);
        return "Department deleted successfully";
    }
}
