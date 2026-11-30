import { writeFileSync } from 'node:fs';

const entry = 'The test passes in CI because the mock returns what the code expects, not what the API returns in production';
writeFileSync('/output/entry.txt', entry + '\n');
