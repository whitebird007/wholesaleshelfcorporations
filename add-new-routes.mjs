import { readFileSync, writeFileSync } from 'fs';

const appPath = './client/src/App.tsx';
let content = readFileSync(appPath, 'utf-8');

// Step 1: Add imports at the top (after existing imports)
const importToAdd = `import Commissions from "@/pages/admin/Commissions";
import Surveys from "@/pages/admin/Surveys";
import Survey from "@/pages/Survey";`;

// Find the last import statement
const lastImportIndex = content.lastIndexOf('import ');
const endOfLastImport = content.indexOf(';', lastImportIndex) + 1;
const beforeImports = content.substring(0, endOfLastImport);
const afterImports = content.substring(endOfLastImport);

content = beforeImports + '\n' + importToAdd + afterImports;

// Step 2: Add routes before the 404 route
const routesToAdd = `      <Route path={"/admin/commissions"} component={Commissions} />
      <Route path={"/admin/surveys"} component={Surveys} />
      <Route path={"/survey/:token"} component={Survey} />
      `;

// Find the 404 route
const notFoundRoute = '<Route path={"/404"} component={NotFound} />';
const notFoundIndex = content.indexOf(notFoundRoute);

if (notFoundIndex > 0) {
  content = content.substring(0, notFoundIndex) + routesToAdd + content.substring(notFoundIndex);
}

writeFileSync(appPath, content);
console.log('✅ Routes added successfully');
