class Employee {
    constructor(id, name, role) {
        this.id = id;
        this.name = name;
        this.role = role;
    }

    getDetails() {
        return `ID: ${this.id}\nName: ${this.name}\nRole: ${this.role}`;
    }

    }
    module.exports = Employee;