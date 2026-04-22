// Generated from: test.feature
import { test } from "playwright-bdd";

test.describe('Todo App - Todo hinzufügen', () => {

  test.beforeEach('Background', async ({ Given, page }, testInfo) => { if (testInfo.error) return;
    await Given('I am on the todo app at https://demo.playwright.dev/todomvc/#/', null, { page }); 
  });
  
  test('', async ({ When, Then, page }) => { 
    await When('ich "David ein Geschenk kaufen" als Todo eingebe und Enter drücke', null, { page }); 
    await Then('sehe ich "David ein Geschenk kaufen" als Todo in der Liste', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('test.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":6,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I am on the todo app at https://demo.playwright.dev/todomvc/#/","isBg":true,"stepMatchArguments":[{"group":{"start":24,"value":"https://demo.playwright.dev/todomvc/#/","children":[]}}]},{"pwStepLine":11,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"When ich \"David ein Geschenk kaufen\" als Todo eingebe und Enter drücke","stepMatchArguments":[{"group":{"start":4,"value":"\"David ein Geschenk kaufen\"","children":[{"start":5,"value":"David ein Geschenk kaufen","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":12,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then sehe ich \"David ein Geschenk kaufen\" als Todo in der Liste","stepMatchArguments":[{"group":{"start":9,"value":"\"David ein Geschenk kaufen\"","children":[{"start":10,"value":"David ein Geschenk kaufen","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end