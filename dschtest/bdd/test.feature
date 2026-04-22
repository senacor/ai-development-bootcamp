Feature: Todo App - Todo hinzufügen

    Background:
        Given I am on the todo app at https://demo.playwright.dev/todomvc/#/

    Scenario: 
        When ich "David ein Geschenk kaufen" als Todo eingebe und Enter drücke

        Then sehe ich "David ein Geschenk kaufen" als Todo in der Liste



