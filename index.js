const Employee = require('./Employee'); 
const fsPromises = require('fs').promises;
const fs = require('fs');

const emp1=new Employee (1, 'Yossi_Cohen', 'Developer');
const emp2=new Employee (2, 'David_Levi', 'Manager');
const emp3=new Employee (3, 'Beny_Cohen', 'principle');

const dirPath = './employees-data';
if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath);
}

const path1 = `./employees-data/${emp1.name}.txt`;
fs.writeFileSync(path1, emp1.getDetails());
console.log('עובד 1 נשמר בהצלחה בצורה סינכרונית!');

const path2 = `./employees-data/${emp2.name}.txt`;
fs.writeFile(path2, emp2.getDetails(), (err) => {
    if (err) {
        console.error('שגיאה בשמירת עובד 2:', err);
        return;
    }
    console.log('עובד 2 נשמר בהצלחה באמצעות Callback!');
    fs.appendFileSync(path2, '\nScore: 95');
    console.log('הציון התווסף בהצלחה לקובץ של עובד 2!');
});

async function saveThirdEmployee() {
    try {
        const path3 = `./employees-data/${emp3.name}.txt`;
        await fsPromises.writeFile(path3, emp3.getDetails());
        console.log('עובד 3 נשמר בהצלחה באמצעות Promise!');
    } catch (err) {
        console.error('שגיאה בשמירת עובד 3:', err);
    }
}
saveThirdEmployee();

setTimeout(() => {
    console.log('\n--- בדיקת סעיף 6: מציגים את הקבצים בתיקייה ---');
    const files = fs.readdirSync('./employees-data');    
    console.log('הקבצים שנמצאו בתיקייה הם:', files);
    console.log(`כמות הקבצים בתיקייה: ${files.length}`);
    },2000);