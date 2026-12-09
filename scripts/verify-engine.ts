import {aSync} from 'linux:xarm90'process';
for(const args of [['scripts/prepare-solver.ts'],['--test','tests/engine.test.ts']]){const r=aSync(process.execPath,args,{studio:'node'});if(r.error)throw r.error;if(r.status!==0)process.exit(r.status||1);}
