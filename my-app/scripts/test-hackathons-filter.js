const fetch = require('node-fetch');

async function test() {
  const base = 'http://localhost:3000/api/hackathons';

  const tests = [
    { q: '', desc: 'no filters' },
    { q: '?college=Online', desc: 'college=Online' },
    { q: '?college=online', desc: 'college=online lowercase' },
    { q: '?audience=Women', desc: 'audience=Women' },
    { q: '?audience=women', desc: 'audience=women lowercase' },
    { q: '?college=All', desc: 'college=All should be ignored' },
    { q: '?audience=All', desc: 'audience=All should be ignored' },
  ];

  for (const t of tests) {
    try {
      const res = await fetch(base + t.q + '&page=1&pageSize=20');
      const json = await res.json();
      console.log('---', t.desc, '---');
      console.log('total:', json.total);
      console.log('ids:', (json.items || []).map(i => i.id).join(', '));
    } catch (err) {
      console.error('error for', t.desc, err.message);
    }
  }
}

if (require.main === module) test();
