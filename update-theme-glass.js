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
      
      // Fix my earlier tranzinc mistake
      content = content.replace(/tranzinc-/g, 'translate-');

      // Now apply deep black glassmorphism to components
      
      // Global background is handled in layout.tsx, but let's fix Cards
      // Instead of bg-zinc-900 border-zinc-800
      content = content.replace(/bg-zinc-900 border-zinc-800/g, 'bg-white/[0.02] backdrop-blur-xl border-white/10');
      content = content.replace(/bg-zinc-900\/50/g, 'bg-white/[0.02] backdrop-blur-xl border border-white/10');
      content = content.replace(/bg-zinc-900\/30/g, 'bg-white/[0.01] backdrop-blur-md border border-white/5');
      content = content.replace(/bg-zinc-900/g, 'bg-white/[0.02] backdrop-blur-xl border-white/10');
      
      // Inputs and minor elements
      content = content.replace(/bg-zinc-800\/80/g, 'bg-white/[0.03] backdrop-blur-md border-white/10');
      content = content.replace(/bg-zinc-800\/50/g, 'bg-white/[0.02] backdrop-blur-sm border-white/10');
      content = content.replace(/bg-zinc-800/g, 'bg-white/[0.05] border-white/10 backdrop-blur-md');
      
      // Borders
      content = content.replace(/border-zinc-900/g, 'border-white/10');
      content = content.replace(/border-zinc-800\/50/g, 'border-white/5');
      content = content.replace(/border-zinc-800/g, 'border-white/10');
      content = content.replace(/border-zinc-700/g, 'border-white/20');
      
      // Text
      content = content.replace(/text-zinc-500/g, 'text-white/50');
      content = content.replace(/text-zinc-400/g, 'text-white/60');
      content = content.replace(/text-zinc-300/g, 'text-white/80');
      content = content.replace(/text-zinc-200/g, 'text-white/90');
      content = content.replace(/text-zinc-100/g, 'text-white');
      
      // Gradients
      content = content.replace(/from-white to-zinc-400/g, 'from-white to-white/50');
      
      // Hover effects
      content = content.replace(/hover:bg-zinc-900/g, 'hover:bg-white/5');
      content = content.replace(/hover:bg-zinc-800\/50/g, 'hover:bg-white/5');
      content = content.replace(/hover:bg-zinc-800/g, 'hover:bg-white/10');
      content = content.replace(/hover:bg-zinc-700/g, 'hover:bg-white/10');
      
      // Rings
      content = content.replace(/focus:ring-zinc-500/g, 'focus:ring-white/20');
      
      // Specific replacements for the Kanban cards and other hardcoded zincs
      content = content.replace(/bg-zinc-500\/10/g, 'bg-white/5');
      content = content.replace(/border-zinc-500\/20/g, 'border-white/10');

      fs.writeFileSync(fullPath, content);
    }
  }
}

replaceInDir('d:/personal-manager/app');
replaceInDir('d:/personal-manager/components');
