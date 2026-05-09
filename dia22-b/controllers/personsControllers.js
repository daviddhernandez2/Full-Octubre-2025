const { listPersons, getPerson, createPerson, updatePerson, deletePerson } = require('../models/personsModel');

const listPersonController = (req, res) => {
    const persons = listPersons();
    res.status(200).json(persons);
}

const getPersonController = (req, res) => {
    const person = getPerson(req.params.id);
    if (!person) return res.status(404).json({ error: 'Person not found' });
    res.status(200).json(person);
}

const createPersonController = (req, res) => {
    const { name, surname, is_teacher, birthdate } = req.body;
    if (!name || !surname || !birthdate) {
        return res.status(400).json({ error: 'Missing fields' });
    }
    const newPerson = createPerson(req.body);
    res.status(201).json(newPerson);
}

const updatePersonController = (req, res) => {
    const person = getPerson(req.params.id);
    if (!person) return res.status(404).json({ error: 'Person not found' });

    const updated = updatePerson(req.params.id, req.body);
    res.status(201).json(updated);
}

const deletePersonController = (req, res) => {
    const person = getPerson(req.params.id);

    if (!person) {
        return res.status(404).json({ error: 'Person not found' });
    }
    
    deletePerson(req.params.id)
    res.json({ message: 'Person deleted' });
}

module.exports = {
    listPersonController,
    getPersonController,
    createPersonController,
    updatePersonController,
    deletePersonController
};