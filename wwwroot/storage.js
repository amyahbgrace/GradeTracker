// so this is whats going to like save all the stuff to a persons browser
//this brings forth the list of classes or nothing is nothing has happened
function loadClasses() {
    return JSON.parse(localStorage.getItem('classes')) || [];
}

//and then this will be what saves the classes put in
function saveClasses(classes) {
    localStorage.setItem('classes', JSON.stringify(classes));
}



//shouldnt be edited untill im adding in like accounts
//changing the user id so its easier to account later dont have the aspn dashboard acess rn so later

/*function makeId() {
    if (crypto.randomUUID) {
        return crypto.randomUUID();
    }

    return Date.now().toString(36) + Math.random().toString(36).slice(2);
}*/