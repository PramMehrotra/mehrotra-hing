{
  const f = document.getElementById('enq');
  if (f) {
    f.addEventListener('submit', ev => {
      ev.preventDefault();
      const g = id => document.getElementById(id).value.trim();
      const name = g('f-name');
      if (!name) { document.getElementById('f-name').focus(); document.getElementById('sent').textContent = 'Please enter your name.'; return; }
      const lines = ['Hello Mehrotra Hing,', 'Name: ' + name];
      if (g('f-city')) lines.push('City: ' + g('f-city'));
      lines.push('Product: ' + g('f-prod'));
      if (g('f-qty')) lines.push('Quantity: ' + g('f-qty'));
      if (g('f-msg')) lines.push(g('f-msg'));
      lines.push('Please share today\'s rate.');
      const url = 'https://wa.me/919315801452?text=' + encodeURIComponent(lines.join('\n'));
      const s = document.getElementById('sent');
      s.textContent = '';
      const a = document.createElement('a');
      a.href = url; a.rel = 'noopener'; a.textContent = 'Tap here if WhatsApp did not open';
      s.append('Opening WhatsApp… ', a);
      let w = null;
      try { w = window.open(url, '_blank', 'noopener'); } catch (_) {}
      if (!w) { try { location.href = url; } catch (_) {} }
    });
  }
}
