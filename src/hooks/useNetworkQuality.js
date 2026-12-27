import { useEffect, useState } from 'react';

function readConnectionInfo() {
  if (typeof navigator === 'undefined') {
    return { saveData: false, effectiveType: '4g', isSlow: false };
  }
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (!conn) {
    return { saveData: false, effectiveType: '4g', isSlow: false };
  }
  const saveData = Boolean(conn.saveData);
  const effectiveType = conn.effectiveType || '4g';
  const isSlow = saveData || effectiveType === 'slow-2g' || effectiveType === '2g' || effectiveType === '3g';
  return { saveData, effectiveType, isSlow };
}

/**
 * Reads the browser Network Information API (when supported) so heavy
 * animations, preloads, and splash delays automatically back off on slow/save-data links.
 */
export function useNetworkQuality() {
  const [info, setInfo] = useState(readConnectionInfo);

  useEffect(() => {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (!conn || !conn.addEventListener) return undefined;
    const onChange = () => setInfo(readConnectionInfo());
    conn.addEventListener('change', onChange);
    return () => conn.removeEventListener('change', onChange);
  }, []);

  return info;
}

export function getNetworkQualitySnapshot() {
  return readConnectionInfo();
}
