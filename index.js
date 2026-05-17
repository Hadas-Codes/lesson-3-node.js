const fs = require('fs');
const Employee = require('./Employee'); 
fs.mkdirSync('./employees-data');
const emp1=new Employee (1, 'Yossi_Cohen', 'Developer');
const emp2=new Employee (2, 'David_Levi', 'Manager');
const emp3=new Employee (3, 'Beny_Cohen', 'principle');
module.exports = Employee;