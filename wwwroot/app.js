//so this is whats going to be making the main index page work, it likes links the calculation and clicking to the front

const classes = loadClasses();

//the gpa box, i waent in the top right corner
const gpa = overallGpa(classes);
document.getElementById('gpa').textContent = gpa === null ? 'No grades yet' : gpa.toFixed(2);

//this is class card, make one for eaech class
const classList = document.getElementById('class-list');

classes.forEach(oneClass => {
    const classPage = `class.html?id=${oneClass.id}`;

    const card = document.createElement('div'); // opens link
    card.className = 'class-card';


    card.addEventListener('click', () => {
        window.location.href = classPage;
    })

    const info = document.createElement('div');
    info.className = 'class-info';

    const name = document.createElement('a');
    name.className = 'class-name'; //this part is bold
    name.href = classPage;
    name.textContent = oneClass.name;
    const nameRow = document.createElement('div');
    nameRow.className = 'class-name-row';
    nameRow.appendChild(name);

    //separating the code cuz i dont want it bold
    if (oneClass.code) {
        const code = document.createElement('span');
        code.className = 'class-code';
        code.textContent = oneClass.code;
        nameRow.appendChild(code);
    }

    info.appendChild(nameRow);

    if (oneClass.link && (oneClass.link.startsWith('https://') || oneClass.link.startsWith('http://'))) {
        info.appendChild(makeCardLink('brightspace', oneClass.link));
    }


    if (oneClass.email) {
        info.appendChild(makeCardLink(oneClass.email, `https://outlook.office.com/mail/deeplink/compose?to=${encodeURIComponent(oneClass.email)}`));
    }

    const grade = document.createElement('div');
    const percent = classPercent(oneClass);
    grade.className = 'class-grade';

    if (percent === null) {
        grade.textContent = '-';
    } else {
        const percentText = document.createElement('div');
        percentText.textContent = `${percent.toFixed(1)}%`;
        percentText.className = 'class-percent';

        const letter = document.createElement('div');
        letter.className = 'class-letter';
        letter.textContent = letterGrade(percent).letter;

        grade.appendChild(letter);
        grade.appendChild(percentText);
    }


    //adding more information to the cards
    const notes = document.createElement('ul');
    notes.className = 'class-notes';

    let tasksLeft = 0;
    oneClass.items.forEach(item => {
        if (item.grade === null && item.name !== '') {
            tasksLeft += 1;
        }
    });

const tasksNote = document.createElement('li');
tasksNote.textContent = tasksLeft === 1 ? '1 task left' : `${tasksLeft} tasks left`;
notes.appendChild(tasksNote);

    const goal = nextGoal(oneClass);
    if (goal !== null) {
        const goalNote = document.createElement('li');

        if (goal.needed <= 0) {
            goalNote.textContent = `${goal.to} locked in`;
        } else if (goal.needed > 100) {
            goalNote.textContent = `${goal.to} out of reach`;
        } else {
            goalNote.textContent = `${Math.ceil(goal.needed)}% average \n needed for a ${goal.to}`;
        }

        notes.appendChild(goalNote);
    }



card.appendChild(info);
card.appendChild(grade);
card.appendChild(notes);
classList.appendChild(card);

});
function makeCardLink(text, address) {
    const link = document.createElement('a');
    link.className = 'card-link';
    link.textContent = text;
    link.href = address;
    link.target = '_blank';
    link.rel = 'noopener';
    link.addEventListener('click', (event) => {
        event.stopPropagation();
    });
    return link;
}