const Employee = require("./EmployeeClass");
const fs = require('fs')

const emp1 = new Employee(123, "Moshe", 25000);
const emp2 = new Employee(256, "David", 30000);
const emp3 = new Employee(546, "Avi", 15000);


// צורה סינכרונית
const saveEmp1 = (emp) => {
    const fileContent = `Employee ID: ${emp.empId}\nEmployee Name: ${emp.empName}\nSalary: ${emp.salary}`;

    fs.writeFileSync(`employees-data/${emp.empName}.txt`, fileContent, 'utf8');
}


// callback -  צורה אסינכרונית 
const saveEmp2 = (emp, cb) => {
    const fileContent = `Employee ID: ${emp.empId}\nEmployee Name: ${emp.empName}\nSalary: ${emp.salary}`;
    
    fs.writeFile(`employees-data/${emp.empName}.txt`, fileContent, 'utf8', (err) => {
        if(err){
            console.log('Error saving employee 2:', err.message);           
        } else {
            console.log(`Employee ${emp.empName} saved successfully using Callback!`);
            cb();
        }
    });
}

//מקוצר promise -  צורה אסינכרונית 
const saveEmp3 = (emp) => {
    const fileContent = `Employee ID: ${emp.empId}\nEmployee Name: ${emp.empName}\nSalary: ${emp.salary}`;

    return fs.promises.writeFile(`employees-data/${emp.empName}.txt`, fileContent, 'utf8');
}


// הרצת שלושת הקבצים

// עובד 1
try{
    saveEmp1(emp1);
    console.log(`Employee ${emp1.empName} saved successfully using Synchronous method!`);
} catch(err){
    console.log('Error saving employee 1:', err.message);
}

// עובד 2
saveEmp2(emp2, () => {
    console.log("Callback for employee 2 was executed!");    
});

// עובד 3
saveEmp3(emp3)
    .then(() => {
        console.log(`Employee ${emp3.empName} saved successfully using Promise!`);
    })
    .catch((err) => {
        console.log('Error saving employee 3:', err.message);
    });