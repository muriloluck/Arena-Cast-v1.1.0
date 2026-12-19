/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';

type UpdateStatus =
  | 'idle'
  | 'checking'
  | 'available'
  | 'downloading'
  | 'downloaded'
  | 'up-to-date'
  | 'error';

interface UpdateActionResult {
  ok: boolean;
  error?: string;
}

interface ElectronUpdaterAPI {
  isElectron?: boolean;
  getAppVersion?: () => Promise<string>;
  checkForUpdates?: () => Promise<UpdateActionResult>;
  downloadUpdate?: () => Promise<UpdateActionResult>;
  installUpdate?: () => Promise<UpdateActionResult>;
  onUpdateChecking?: (cb: () => void) => () => void;
  onUpdateAvailable?: (cb: (payload?: { version?: string }) => void) => () => void;
  onUpdateNotAvailable?: (cb: () => void) => () => void;
  onUpdateProgress?: (cb: (payload?: { percent?: number }) => void) => () => void;
  onUpdateDownloaded?: (cb: (payload?: { version?: string }) => void) => () => void;
  onUpdateError?: (cb: (payload?: { message?: string }) => void) => () => void;
}

function getElectronAPI(): ElectronUpdaterAPI | null {
  if (typeof window === 'undefined') return null;
  return (window as Window & { electronAPI?: ElectronUpdaterAPI }).electronAPI ?? null;
}

export default function App() {
  const electronAPI = getElectronAPI();
  const [appVersion, setAppVersion] = useState<string>('');
  const [status, setStatus] = useState<UpdateStatus>('idle');
  const [nextVersion, setNextVersion] = useState<string>('');
  const [progress, setProgress] = useState<number>(0);
  const [errorMsg, setErrorMsg] = useState<string>('');

  useEffect(() => {
    if (!electronAPI) return;

    let mounted = true;
    electronAPI.getAppVersion?.().then((ver) => {
      if (mounted && ver) setAppVersion(ver);
    }).catch(() => {});

    const unsubs = [
      electronAPI.onUpdateChecking?.(() => {
        setErrorMsg('');
        setStatus('checking');
      }),
      electronAPI.onUpdateAvailable?.((payload) => {
        setErrorMsg('');
        setNextVersion(payload?.version || '');
        setStatus('available');
      }),
      electronAPI.onUpdateNotAvailable?.(() => {
        setErrorMsg('');
        setStatus('up-to-date');
      }),
      electronAPI.onUpdateProgress?.((payload) => {
        const pct = Math.max(0, Math.min(100, Math.round(payload?.percent ?? 0)));
        setProgress(pct);
        setStatus('downloading');
      }),
      electronAPI.onUpdateDownloaded?.(() => {
        setProgress(100);
        setStatus('downloaded');
      }),
      electronAPI.onUpdateError?.((payload) => {
        setErrorMsg(payload?.message || 'Erro ao atualizar');
        setStatus('error');
      })
    ].filter((fn): fn is () => void => typeof fn === 'function');

    return () => {
      mounted = false;
      unsubs.forEach((unsub) => unsub());
    };
  }, [electronAPI]);

  const handleUpdateClick = async () => {
    if (!electronAPI) {
      window.alert('Auto-update disponível apenas no app instalado');
      return;
    }

    if (status === 'checking' || status === 'downloading') return;

    if (status === 'available') {
      setProgress(0);
      setStatus('downloading');
      const res = await electronAPI.downloadUpdate?.();
      if (res && !res.ok) {
        setErrorMsg(res.error || 'Falha ao baixar atualização');
        setStatus('error');
      }
      return;
    }

    if (status === 'downloaded') {
      await electronAPI.installUpdate?.();
      return;
    }

    setErrorMsg('');
    setStatus('checking');
    const res = await electronAPI.checkForUpdates?.();
    if (res && !res.ok) {
      setErrorMsg(res.error || 'Não foi possível verificar');
      setStatus('error');
    }
  };

  const buttonLabel = (() => {
    switch (status) {
      case 'checking':
        return 'Verificando...';
      case 'available':
        return `Baixar v${nextVersion || 'nova'}`;
      case 'downloading':
        return `Baixando ${progress}%`;
      case 'downloaded':
        return 'Reiniciar e atualizar';
      case 'up-to-date':
        return 'Atualizado';
      default:
        return 'Check Update';
    }
  })();

  const isBusy = status === 'checking' || status === 'downloading';

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999 }}>
      <div
        style={{
          backgroundColor: '#dc2626',
          color: '#ffffff',
          padding: '8px 16px',
          fontWeight: 700,
          fontSize: '14px'
        }}
      >
        TESTE VISUAL 123
      </div>
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '10px 18px',
          backgroundColor: 'rgba(24, 24, 27, 0.95)',
          borderBottom: '1px solid #2a2a30',
          backdropFilter: 'blur(8px)'
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: '16px',
            fontWeight: 700,
            color: '#f4f4f5',
            letterSpacing: '-0.01em'
          }}
        >
          Abyss Live
        </h1>
        <span
          style={{
            padding: '2px 8px',
            borderRadius: '999px',
            backgroundColor: '#27272c',
            border: '1px solid #3a3a44',
            fontSize: '12px',
            fontWeight: 600,
            color: '#d4d4d8'
          }}
        >
          v{appVersion || '0.0.0'}
        </span>
        <button
          type="button"
          onClick={handleUpdateClick}
          disabled={isBusy}
          title={errorMsg || undefined}
          style={{
            padding: '6px 14px',
            borderRadius: '8px',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            backgroundColor: status === 'downloaded' ? '#22c55e' : '#5865f2',
            color: status === 'downloaded' ? '#09090b' : '#ffffff',
            fontSize: '13px',
            fontWeight: 600,
            cursor: isBusy ? 'not-allowed' : 'pointer',
            opacity: isBusy ? 0.65 : 1,
            boxShadow: '0 2px 8px rgba(88, 101, 242, 0.35)'
          }}
        >
          {buttonLabel}
        </button>
      </header>
    </div>
  );
}
