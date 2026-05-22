const fs = require('fs');
const path = require('path');

function replaceInDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      replaceInDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      content = content.replace(/slate-/g, 'zinc-');
      content = content.replace(/bg-blue-600/g, 'bg-zinc-100');
      content = content.replace(/hover:bg-blue-700/g, 'hover:bg-white');
      content = content.replace(/text-white px-4/g, 'text-zinc-900 px-4');
      content = content.replace(/text-white px-6/g, 'text-zinc-900 px-6');
      content = content.replace(/text-blue-400/g, 'text-zinc-300');
      content = content.replace(/bg-blue-500\/10/g, 'bg-zinc-500/10');
      content = content.replace(/border-blue-500\/20/g, 'border-zinc-500/20');
      content = content.replace(/bg-blue-500/g, 'bg-white');
      content = content.replace(/text-blue-500/g, 'text-zinc-300');
      content = content.replace(/focus:ring-blue-500/g, 'focus:ring-zinc-500');
      fs.writeFileSync(fullPath, content);
    }
  }
}
replaceInDir('d:/personal-manager/app');
replaceInDir('d:/personal-manager/components');
