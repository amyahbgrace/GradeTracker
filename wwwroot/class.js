//so then this makes the class page work obvi this is going to be long and ocnfusing  refure plan
//what class is happening and what happenes when u clikc it
const id = new URLSearchParams(window.location.search).get('id');

const classes = loadClasses();
const oneClass = classes.find(c => c.id === id);

const itemsBody = document.getElementById('items');
//let editingItem = null;

if (oneClass) {
    const title = document.getElementById('class-title');
    title.textContent = oneClass.name;

    if (oneClass.code) {
        const code = document.createElement('span');
        code.className = 'title-code';
        code.textContent = ` - ${oneClass.code}`;
        title.appendChild(code);
    }


    document.title = oneClass.name;
    const classLink = document.getElementById('class-link');
    const emailBox = document.getElementById('email-box');

    if (oneClass.email) {
        const emailLink = document.getElementById('class-email');
        emailLink.textContent = oneClass.email;
        emailLink.href = `https://outlook.office.com/mail/deeplink/compose?to=${encodeURIComponent(oneClass.email)}`;
    } else {
        emailBox.remove();
    }
    document.getElementById('edit-class').href = `add.html?id=${oneClass.id}`;
    drawItems();

    if (oneClass.link && (oneClass.link.startsWith('https://') || oneClass.link.startsWith('http://'))) {
        classLink.href = oneClass.link;
    } else {
        classLink.remove();
    }
    

    
} else {
    window.location.href = 'index.html';
}

//added new assignemnt and things and like their weight and grade
/*const newName = document.getElementById('new-name');
const newWeight = document.getElementById('new-weight');
const newGrade = document.getElementById('new-grade');

function addNewItem() {
    if (newName.value.trim() === '') {
        newName.focus();
        return;
    }

    oneClass.item.push({
        name: newName.value.trim(),
        weight: Number(newWeight.value),
        grade: newGrade.value === '' ? null : Number(newGrade.value)
    });
    saveClasses(classes);

    newName.value = '';
    newWeight.value = '';
    newGrade.value = '';
    newName.focus();

    drawItems();

}*/

document.getElementById('add-item').addEventListener('click', () => {
    oneClass.items.push({ name: '', weight: 0, grade: null });
    saveClasses(classes);
    drawItems();

    itemsBody.lastElementChild.querySelector('input').focus();
});

/*document.getElementById('add-item').addEventListener('click', addNewItem);

[newName, newWeight, newGrade].forEach(box => {
    box.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            addNewItem();
        }
    });
});

/*window.addEventListener('pagehide', () => {
    if (newName.value.trim() !== '') {
        addNewItem();
    }
});*/


//being able to delete classes
document.getElementById('delete-class').addEventListener('click', () => {
    if (confirm(`Delete ${oneClass.name}? This Cant be undone.`)) {
        /*newName.value = ''; //dont wanan autosave when trying to delete*/
        const otherClasses = classes.filter(c => c !== oneClass);
        saveClasses(otherClasses);
        window.location.href = 'index.html';
    }
});

//making a new row with all the details for each assignemtn/exams
function drawItems() {
    itemsBody.innerHTML = '';

    oneClass.items.forEach(item => {
        const nameInput = makeInput('text', item.name);
        nameInput.placeholder = 'Test 1';
        nameInput.addEventListener('input', () => {
            item.name = nameInput.value;
            saveClasses(classes);
        });

        /*const weightInput = makeInput('number', item.weight);
        weightInput.addEventListener('input', () => {
            item.weight = Number(weightInput.value);
            saveAndUpdate();
        });*/

        const weightInput = makeInput('text', item.weight);
        weightInput.inputMode = 'decimal';
        weightInput.addEventListener('input', () => {
            item.weight = Number(weightInput.value) || 0;

            saveAndUpdate();
        });

        //iif its empty its not 0 its just emplty
      /*  const gradeInput = makeInput('number', item.grade === null ? '' : item.grade);
        gradeInput.addEventListener('input', () => {
            item.grade = gradeInput.value === '' ? null : Number(gradeInput.value);
            saveAndUpdate();
        }); */

        const gradeInput = makeInput('text', item.grade === null ? '' : item.grade);
        gradeInput.placeholder = '90 or 18/20';
        gradeInput.addEventListener('input', () => {
            item.grade = parseGrade(gradeInput.value);
            saveAndUpdate();
        });
        gradeInput.addEventListener('change', () => {
            if (item.grade !== null) {
                gradeInput.value = Math.round(item.grade * 100) / 100;
            }
        });

        const deleteButton = document.createElement('button');
        deleteButton.className = 'icon-button';
        deleteButton.textContent = 'X';
        deleteButton.addEventListener('click', () => {
            oneClass.items = oneClass.items.filter(i => i !== item);
            saveClasses(classes);
            drawItems();
        });
        //makes it like a table of iteams and their details
        const row = document.createElement('tr');
        [nameInput, weightInput, gradeInput, deleteButton].forEach(element => {
            const cell = document.createElement('td');
            cell.appendChild(element);
            row.appendChild(cell);
        });
        itemsBody.appendChild(row);
    });
    updateSummary();
}

//what happenes to the input that get put in box
function makeInput(type, value) {
    const input = document.createElement('input');
    input.type = type;
    input.value = value;
    if (type === 'number') {
        input.min = 0;
        input.step = 'any';
    }
    return input;
}

//saves it adn liek calcualtes the details
function saveAndUpdate() {
    saveClasses(classes);
    updateSummary();
}

//fills in whats been calculated in all the stops
function updateSummary() {
    const percent = classPercent(oneClass);
    document.getElementById('class-percent').textContent = percent === null ? '-' : `${percent.toFixed(2)}%`;
    document.getElementById('class-letter').textContent = percent === null ? '-' : letterGrade(percent).letter;
}

//feedback to make fractions work
function parseGrade(text) {
    const typed = text.trim();
    if (typed === '') return null;

    if (typed.includes('/')) {
        const parts = typed.split('/');
        const score = Number(parts[0]);
        const outOf = Number(parts[1]);

        if (isNaN(score) || isNaN(outOf) || outOf === 0) return null;

        return score / outOf * 100;
    }

    const number = Number(typed);
    return isNaN(number) ? null : number;
}