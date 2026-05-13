package com.example.employee_service.controller;

import com.example.employee_service.entity.Employee;
import com.example.employee_service.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin("*")
@RestController
@RequestMapping("/employees")
public class EmployeeController
{
    //Injects service object automatically
    @Autowired
    private EmployeeService service;

    //Fetches all employees.
    @GetMapping
    public List<Employee> getAll()
    {
        return service.getAllEmployees();
    }

    //Gets one employee using ID.
    @GetMapping("/{id}")
    public Employee getById(@PathVariable Long id)
    {
        return service.getEmployeeById(id);
    }

    @PostMapping
    public Employee create(@RequestBody Employee employee)
    {
        return service.createEmployee(employee);
    }

    //Updates existing employee.
    @PutMapping("/{id}")
    //URL gives id
    //Body gives new data
    //        ↓
    //Service updates database
    public Employee update(
            @PathVariable Long id,
            @RequestBody Employee employee)
    {
        return service.updateEmployee(id,employee);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id)
    {
        service.deleteEmployee(id);
    }
}
