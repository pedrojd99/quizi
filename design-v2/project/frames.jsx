// frames.jsx — Mobile + Browser frame primitives + Mascot

const Mascot = ({ size = 'sm', variant = 'primary' }) => (
  <span className={`blob ${size === 'lg' ? 'lg' : size === 'xl' ? 'xl' : ''} ${variant === 'lime' ? 'lime' : variant === 'pop' ? 'pop' : ''}`}>
    <span className="smile" />
  </span>
);

const StatusBar = ({ time = "9:41", dark = false }) => (
  <div className="status-bar" style={{ color: dark ? '#fff' : 'var(--q-ink)' }}>
    <span>{time}</span>
    <span className="icons">
      <svg width="16" height="11" viewBox="0 0 16 11" fill="none"><path d="M1 6.5 L3 4.5 L5 6.5 L8 3.5 L11 6.5 L13 4.5 L15 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>
      <svg width="14" height="10" viewBox="0 0 14 10" fill="currentColor"><path d="M0 7h2v3H0zM4 5h2v5H4zM8 3h2v7H8zM12 0h2v10h-2z"/></svg>
      <svg width="22" height="11" viewBox="0 0 22 11" fill="none"><rect x="0.5" y="0.5" width="18" height="10" rx="2.5" stroke="currentColor" opacity="0.4"/><rect x="2" y="2" width="13" height="7" rx="1.5" fill="currentColor"/><rect x="19.5" y="3.5" width="1.5" height="4" rx="0.5" fill="currentColor" opacity="0.4"/></svg>
    </span>
  </div>
);

const Phone = ({ children, dark = false, time, screenBg }) => (
  <div className="phone">
    <div className="phone-notch" />
    <div className="phone-screen" style={{ background: screenBg }}>
      <StatusBar time={time} dark={dark} />
      <div className="app-content">{children}</div>
    </div>
  </div>
);

const Browser = ({ url = "quizy.app", children, contentBg }) => (
  <div className="browser">
    <div className="browser-bar">
      <div className="browser-dots"><span /><span /><span /></div>
      <div className="browser-url">{url}</div>
      <div style={{ width: 40 }} />
    </div>
    <div className="browser-content" style={{ background: contentBg }}>
      {children}
    </div>
  </div>
);

// Tiny icon set for mockups — line icons, single weight
const Icon = ({ name, size = 18, color = "currentColor" }) => {
  const s = { width: size, height: size, fill: 'none', stroke: color, strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'plus':    return <svg {...s} viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>;
    case 'home':    return <svg {...s} viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9a2 2 0 0 1-2 2h-4v-7h-6v7H5a2 2 0 0 1-2-2z"/></svg>;
    case 'library': return <svg {...s} viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></svg>;
    case 'spark':   return <svg {...s} viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/></svg>;
    case 'flame':   return <svg {...s} viewBox="0 0 24 24"><path d="M12 22c4 0 7-3 7-7 0-3-2-5-4-7-2 2-3 4-3 6 0-3-1-5-3-8-3 3-4 6-4 9 0 4 3 7 7 7z"/></svg>;
    case 'users':   return <svg {...s} viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2 21c0-3.5 3-6 7-6s7 2.5 7 6"/><circle cx="17" cy="6" r="2.5"/><path d="M22 17c0-2.5-1.5-4-4-4"/></svg>;
    case 'play':    return <svg {...s} viewBox="0 0 24 24"><path d="M7 5l12 7-12 7z"/></svg>;
    case 'pdf':     return <svg {...s} viewBox="0 0 24 24"><path d="M7 3h8l4 4v14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM14 3v5h5"/></svg>;
    case 'check':   return <svg {...s} viewBox="0 0 24 24"><path d="M4 12l5 5L20 6"/></svg>;
    case 'x':       return <svg {...s} viewBox="0 0 24 24"><path d="M6 6l12 12M18 6l-12 12"/></svg>;
    case 'arrow-r': return <svg {...s} viewBox="0 0 24 24"><path d="M5 12h14M13 5l7 7-7 7"/></svg>;
    case 'arrow-l': return <svg {...s} viewBox="0 0 24 24"><path d="M19 12H5M11 5l-7 7 7 7"/></svg>;
    case 'search':  return <svg {...s} viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/></svg>;
    case 'heart':   return <svg {...s} viewBox="0 0 24 24"><path d="M12 21s-7-5-9-10c-1-3 1-6 4-6 2 0 4 2 5 4 1-2 3-4 5-4 3 0 5 3 4 6-2 5-9 10-9 10z"/></svg>;
    case 'share':   return <svg {...s} viewBox="0 0 24 24"><circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.5 10.5l7-4M8.5 13.5l7 4"/></svg>;
    case 'clock':   return <svg {...s} viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
    case 'trophy':  return <svg {...s} viewBox="0 0 24 24"><path d="M8 4h8v4a4 4 0 0 1-8 0V4zM6 4H4v2a3 3 0 0 0 3 3M18 4h2v2a3 3 0 0 1-3 3M10 13h4l-1 5h-2z M9 21h6"/></svg>;
    case 'mic':     return <svg {...s} viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>;
    case 'image':   return <svg {...s} viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M3 18l5-5 4 4 3-3 6 6"/></svg>;
    case 'youtube': return <svg {...s} viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="3"/><path d="M11 10l4 2-4 2z" fill={color}/></svg>;
    case 'bell':    return <svg {...s} viewBox="0 0 24 24"><path d="M6 10a6 6 0 0 1 12 0v4l2 3H4l2-3zM10 20a2 2 0 0 0 4 0"/></svg>;
    case 'dots':    return <svg {...s} viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/></svg>;
    case 'star':    return <svg {...s} viewBox="0 0 24 24"><path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z"/></svg>;
    case 'lock':    return <svg {...s} viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>;
    case 'sparkles':return <svg {...s} viewBox="0 0 24 24"><path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5zM19 14l.7 2.3L22 17l-2.3.7L19 20l-.7-2.3L16 17l2.3-.7zM5 4l.5 1.5L7 6l-1.5.5L5 8l-.5-1.5L3 6l1.5-.5z" fill={color}/></svg>;
    default: return null;
  }
};

Object.assign(window, { Mascot, Phone, Browser, Icon, StatusBar });
