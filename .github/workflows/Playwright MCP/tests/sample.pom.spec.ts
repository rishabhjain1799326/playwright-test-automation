import { test, expect } from '../src/fixtures/test-fixtures';

test('fill demo form using Page Object (fixtures)', async ({ home, baseURL }) => {
  await home.goto(baseURL);
  await home.fillName('Rishabh Jain');
  await home.fillEmail('xyz@gmail.com');
  await home.fillPhone('9999999999');
  await home.selectMale();
});
