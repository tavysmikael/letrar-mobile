import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type PropsWithChildren,
} from 'react';
import { openDatabaseAsync, type SQLiteDatabase } from 'expo-sqlite';
import { migrate } from './migrations';
import { SqliteProfileRepository } from '../../features/profiles/sqlite-profile-repository';
import { advanceOnboarding } from '../../features/onboarding/application/save-progress';
import type {
  LocalProfile,
  ProfileIcon,
  ProfileRepository,
} from '../../features/onboarding/domain/onboarding';
import { StatusScreen } from '../../design-system/StatusScreen';
import { ptBR } from '../../i18n/pt-BR';

interface Foundation {
  profile: LocalProfile;
  busy: boolean;
  error: string | null;
  advance(icon?: ProfileIcon): Promise<void>;
  setAutoplay(enabled: boolean): Promise<void>;
  restart(): Promise<void>;
  clearError(): void;
}
const FoundationContext = createContext<Foundation | null>(null);

export function FoundationProvider({ children }: PropsWithChildren) {
  const [profile, setProfile] = useState<LocalProfile | null>(null);
  const [repository, setRepository] = useState<ProfileRepository | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [retry, setRetry] = useState(0);
  const saving = useRef(false);

  useEffect(() => {
    let cancelled = false;
    const initialization = (async (): Promise<SQLiteDatabase> => {
      const connection = await openDatabaseAsync('letrar.db');
      try {
        await migrate(connection);
        const nextRepository = new SqliteProfileRepository(connection);
        const nextProfile = await nextRepository.loadOrCreate();
        if (!cancelled) {
          setRepository(nextRepository);
          setProfile(nextProfile);
        }
        return connection;
      } catch (failure) {
        await connection.closeAsync();
        throw failure;
      }
    })();
    void initialization.catch(() => {
      if (!cancelled) setLoadError(true);
    });
    return () => {
      cancelled = true;
      void initialization
        .then((connection) => connection.closeAsync())
        .catch(() => {
          console.warn(
            'Database initialization or cleanup failed; no data was reset.',
          );
        });
    };
  }, [retry]);

  const save = useCallback(
    async (
      operation: (
        current: LocalProfile,
        repo: ProfileRepository,
      ) => Promise<LocalProfile>,
    ) => {
      if (!profile || !repository || saving.current) return;
      saving.current = true;
      setBusy(true);
      setError(null);
      try {
        setProfile(await operation(profile, repository));
      } catch {
        setError(ptBR.common.saveError);
      } finally {
        saving.current = false;
        setBusy(false);
      }
    },
    [profile, repository],
  );

  if (loadError)
    return (
      <StatusScreen
        error={ptBR.common.loadError}
        retry={() => {
          setLoadError(false);
          setRetry((value) => value + 1);
        }}
      />
    );
  if (!profile || !repository) return <StatusScreen />;
  return (
    <FoundationContext.Provider
      value={{
        profile,
        busy,
        error,
        advance: (icon) =>
          save((current, repo) => advanceOnboarding(repo, current, icon)),
        setAutoplay: (enabled) =>
          save(async (current, repo) => {
            const updated = { ...current, autoplay: enabled };
            await repo.save(updated);
            return updated;
          }),
        restart: () =>
          save(async (current, repo) => {
            const updated = { ...current, stage: 'welcome' as const };
            await repo.save(updated);
            return updated;
          }),
        clearError: () => setError(null),
      }}
    >
      {children}
    </FoundationContext.Provider>
  );
}
export function useFoundation() {
  const value = useContext(FoundationContext);
  if (!value) throw new Error('FoundationProvider is required');
  return value;
}
