import {fakerUK} from "@faker-js/faker";

const {faker} = require('@faker-js/faker');

export const newUser1 = {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    password: faker.internet.password(),
    city: faker.location.city(),
    country: 'Ukraine',
    // phoneNumber: faker.phone.number(),
    phoneNumber: faker.helpers.replaceSymbols('+380#########'),
    streetAddress: faker.location.streetAddress(),
    zipCode: faker.string.numeric(5),
}

export const cardData = {
    cardNumber: faker.finance.creditCardNumber('visa').replace(/-/g, ''),
    cardDate: process.env.CARD_DATE,
    cardCVV: faker.finance.creditCardCVV(),
}

export const apiDataPost = {
    title: 'Posts title',
    body: 'Post body',
    userId: 1,
}

export const apiDataPatch = {
    title: 'Hello AQA',
}