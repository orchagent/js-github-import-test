const fs = require('fs');
const input = JSON.parse(fs.readFileSync('/dev/stdin', 'utf-8'));

const output = {
  result: `GitHub import test: ${input.query || 'no query'}`,
  source: 'js-github-import',
  node_version: process.version,
  timestamp: new Date().toISOString()
};

process.stdout.write(JSON.stringify(output));
