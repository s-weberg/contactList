interface Contact {
    id: number;
    name: string;
    email?: string;
    phone?: string;
    tags?: string[]; // e.g. ['family', 'work']
}

let contacts: Contact[] = [];


//Added 3 contacts
addContact({
    id: 1,
    name: "Sandra",
    email: "sandra@gmail.com",
    phone: "0734063428",
    tags: ["Family"]
})

addContact({
    id: 2,
    name: "Ebba",
    email: "ebba@gmail.com",
    phone: "0734063428",
    tags: ["neighbour"]
})

addContact({
    id: 3,
    name: "Johan",
    email: "johan@gmail.com",
    phone: "0734063428",
    tags: ["family"]
})


function addContact(contact: Contact): void {
    contacts.push(contact);
}

function listContacts(): void {
    console.log(contacts);
}

function findByName(name: string): Contact[] {
    return contacts.filter(contact => contact.name === name);
}

function removeById(id: number): boolean {
    const initialLength = contacts.length;
    contacts = contacts.filter(contact => contact.id !== id);
    return contacts.length < initialLength;
}


//List contacts
listContacts();

//Searching a contact
console.log(findByName("Ebba"));
/*
//Removes conact
removeById(1,);

//Show new list
listContacts();*/