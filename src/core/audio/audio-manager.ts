export interface ManagedPlayer {
  play(): void;
  pause(): void;
  release(): void;
}
export interface AudioBackend {
  configure(): Promise<void>;
  create(
    source: number,
    onStatus: (status: { finished: boolean; error: boolean }) => void,
  ): ManagedPlayer;
}
export type AudioState = {
  status: 'idle' | 'loading' | 'playing' | 'error';
  id: string | null;
  error: 'missing' | 'playback' | null;
};
const idle: AudioState = { status: 'idle', id: null, error: null };

export class AudioManager {
  private backend: AudioBackend;
  private sources: Record<string, number>;
  private player: ManagedPlayer | null = null;
  private generation = 0;
  private listeners = new Set<() => void>();
  private state: AudioState = idle;
  constructor(backend: AudioBackend, sources: Record<string, number>) {
    this.backend = backend;
    this.sources = sources;
  }
  getSnapshot = () => this.state;
  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };
  private update(state: AudioState) {
    this.state = state;
    this.listeners.forEach((listener) => listener());
  }
  stop = () => {
    this.generation += 1;
    const player = this.player;
    this.player = null;
    let failed = false;
    if (player) {
      try {
        player.pause();
      } catch {
        failed = true;
      }
      try {
        player.release();
      } catch {
        failed = true;
      }
    }
    this.update(
      failed ? { status: 'error', id: this.state.id, error: 'playback' } : idle,
    );
  };
  async play(id: string): Promise<void> {
    this.stop();
    const request = this.generation;
    const source = this.sources[id];
    if (source === undefined) {
      this.update({ status: 'error', id, error: 'missing' });
      return;
    }
    this.update({ status: 'loading', id, error: null });
    try {
      await this.backend.configure();
      if (request !== this.generation) return;
      const player = this.backend.create(source, (status) => {
        if (request !== this.generation) return;
        if (status.finished || status.error) {
          this.stop();
          if (status.error)
            this.update({ status: 'error', id, error: 'playback' });
        }
      });
      this.player = player;
      player.play();
      this.update({ status: 'playing', id, error: null });
    } catch {
      if (request !== this.generation) return;
      this.stop();
      this.update({ status: 'error', id, error: 'playback' });
    }
  }
}
