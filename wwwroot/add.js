//makes the add class part work yay - adding so like u can edit the calsses once they have been added

const form = document.getElementById('class-form');
const classes = loadClasses();

//if the address has the ?id that menas we came from edit button so it means were editing not creating
const editId = new URLSearchParams(window.location.search).get('id');
const classToEdit = classes.find(c => c.id === editId);

//what happenes when editing, i want the feilds to fill in from the former data adn then u can edit/chagne them
if (classToEdit) {
    document.querySelector('h1').textContent = 'Edit Class';
    document.title = 'Edit Class';
    document.getElementById('cancel').href = `class.html?id=${classToEdit.id}`;

    document.getElementById('name').value = classToEdit.name;
    document.getElementById('code').value = classToEdit.code || '';
    document.getElementById('email').value = classToEdit.email || '';
    document.getElementById('link').value = classToEdit.link|| '';
    document.getElementById('credit-hours').value = classToEdit.creditHours;
}


form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (classToEdit) {

        classToEdit.name = document.getElementById('name').value.trim();
        classToEdit.code = document.getElementById('code').value.trim();
        classToEdit.email = document.getElementById('email').value.trim();
        classToEdit.link = document.getElementById('link').value.trim();
        classToEdit.creditHours = Number(document.getElementById('credit-hours').value);
        saveClasses(classes);

        window.location.href = `class.html?id=${classToEdit.id}`;
    } else {

        const newClass = {
            //id: Date.now().toString(),
           // id: makeId(),
            //id: crypto.randomUUID(), //this will help w acounts later cuz i wanan send to test users new before makinga ccounts LATER
            id: Date.now().toString(),
            name: document.getElementById('name').value,
            code: document.getElementById('code').value,
            email: document.getElementById('email').value.trim(),
            link: document.getElementById('link').value,
            creditHours: Number(document.getElementById('credit-hours').value),
            items: []

        };
        classes.push(newClass);
        saveClasses(classes);

        window.location.href = 'index.html';
    
    }
    
});