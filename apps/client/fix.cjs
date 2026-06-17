const fs = require('fs');
const files = fs.readdirSync('e2e').filter(f => f.endsWith('.spec.ts')).map(f => 'e2e/' + f);
for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/getByLabel\('Email'\)/g, "locator('input[type=\"email\"]')");
  content = content.replace(/getByLabel\('Password'\)/g, "locator('input[type=\"password\"]')");
  content = content.replace(/getByLabel\('First Name'\)/g, "locator('input[name=\"firstName\"]')");
  content = content.replace(/getByLabel\('Last Name'\)/g, "locator('input[name=\"lastName\"]')");
  fs.writeFileSync(file, content);
}
console.log('Done replacement');
