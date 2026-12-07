/// <reference types="cypress" />

describe('Search elements practice', () =>{
    it('Finding buttons from header', () => {
        cy.visit('https://qauto.forstudy.space/', {
            auth: {
                username: 'guest',
                password: 'welcome2qauto'
            },
        })
        cy.get('.header button');
    })

    it('Finding links form footer', () => {
        cy.visit('https://qauto.forstudy.space/', {
            auth: {
                username: 'guest',
                password: 'welcome2qauto'
            },
        })
        cy.get('#contactsSection a');
    })
})

describe('Testing guest login', () => {
    it('Logging in as guest and checking if the right message is displayed', () => {
         cy.visit('https://qauto.forstudy.space/', {
            auth: {
                username: 'guest',
                password: 'welcome2qauto'
            },
        })
        cy.get('.header_right > .header-link').click();
        cy.get('p.header_bar').should('have.text', 'Logged in as guest, any changes will be lost!')
    })
    it('Logging out', () => {
        cy.visit('https://qauto.forstudy.space/', {
            auth: {
                username: 'guest',
                password: 'welcome2qauto'
            },
        })
        cy.get('.header_right > .header-link').click();
        cy.get('.sidebar > .btn-link').click();
        cy.get('h1').should('have.text', 'Do more!');
    })
})