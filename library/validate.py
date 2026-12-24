import json
from pathlib import Path
root = Path(__file__).parent
before = json.loads((root/'before/results.json').read_text())
after = json.loads((root/'after/results.json').read_text())
def samples(data, stage):
    return [s for s in data['samples'] if s['label'].startswith(stage+':')]
def positions(rows):
    return {(s['x'],s['y']) for s in rows}
def frames(rows):
    return {s['stats']['frames'] for s in rows}
assert len(positions(samples(before,'initial-reduce'))) > 1
assert len(positions(samples(before,'live-reduce'))) > 1
assert all(s['stats']['renderer'] == 'webgl' for s in before['samples']+after['samples'])
assert positions(samples(after,'initial-reduce')) == {('0.0000','0.0000')}
assert len(frames(samples(after,'initial-reduce'))) == 1
assert len(positions(samples(after,'live-no-preference'))) > 1
assert len(positions(samples(after,'live-reduce'))) == 1
assert len(positions(samples(after,'explicit-play'))) > 1
assert len(positions(samples(after,'explicit-pause'))) == 1
assert len(frames(samples(after,'explicit-pause'))) == 1
assert next(s for s in after['samples'] if s['label']=='hover-reduce')['x'] != '0.0000'
assert next(s for s in after['samples'] if s['label']=='hover-released')['x'] == '0.0000'
assert not any('/packages/img-auto-parallax/src/' in u for u in after['resources'])
assert any('/packages/img-auto-parallax/dist/define.mjs' in u for u in after['resources'])
print('PASS: baseline sway ignores initial and runtime reduce; built package honors both, resumes, preserves explicit play/pause and hover; actual WebGL; no source-module preload.')
