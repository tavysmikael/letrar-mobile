import {
  AudioManager,
  type AudioBackend,
} from '../src/core/audio/audio-manager';

function setup() {
  const player = { play: jest.fn(), pause: jest.fn(), release: jest.fn() };
  const backend: AudioBackend = {
    configure: jest.fn().mockResolvedValue(undefined),
    create: jest.fn(() => player),
  };
  const manager = new AudioManager(backend, { first: 1, second: 2 });
  return { player, backend, manager };
}
test('missing audio is explicit and never substituted with TTS', async () => {
  const { manager, backend } = setup();
  await manager.play('absent');
  expect(manager.getSnapshot()).toEqual({
    status: 'error',
    id: 'absent',
    error: 'missing',
  });
  expect(backend.create).not.toHaveBeenCalled();
});
test('stops and releases the previous narration before starting another', async () => {
  const { manager, player, backend } = setup();
  await manager.play('first');
  await manager.play('second');
  expect(player.pause).toHaveBeenCalledTimes(1);
  expect(player.release).toHaveBeenCalledTimes(1);
  expect(backend.create).toHaveBeenLastCalledWith(2, expect.any(Function));
});
test('a late configuration request cannot restart a cancelled narration', async () => {
  const { manager, backend } = setup();
  let complete: () => void = () => {
    throw new Error('Not initialized');
  };
  backend.configure = () =>
    new Promise<void>((resolve) => {
      complete = resolve;
    });
  const pending = manager.play('first');
  manager.stop();
  complete();
  await pending;
  expect(backend.create).not.toHaveBeenCalled();
  expect(manager.getSnapshot().status).toBe('idle');
});
test('configuration failure is recoverable on a later attempt', async () => {
  const { manager, backend } = setup();
  backend.configure = jest
    .fn()
    .mockRejectedValueOnce(new Error('Audio unavailable'))
    .mockResolvedValue(undefined);
  await manager.play('first');
  expect(manager.getSnapshot().error).toBe('playback');
  await manager.play('first');
  expect(manager.getSnapshot().status).toBe('playing');
});
test('native playback errors release resources and notify subscribers', async () => {
  const { manager, backend, player } = setup();
  const listener = jest.fn();
  const unsubscribe = manager.subscribe(listener);
  await manager.play('first');
  const create = backend.create as jest.MockedFunction<AudioBackend['create']>;
  create.mock.calls[0]![1]({ finished: false, error: true });
  expect(player.release).toHaveBeenCalledTimes(1);
  expect(manager.getSnapshot().error).toBe('playback');
  expect(listener).toHaveBeenCalled();
  unsubscribe();
});
test('stale completion events cannot stop a newer narration', async () => {
  const { manager, backend } = setup();
  await manager.play('first');
  const create = backend.create as jest.MockedFunction<AudioBackend['create']>;
  const oldStatus = create.mock.calls[0]![1];
  await manager.play('second');
  oldStatus({ finished: true, error: false });
  expect(manager.getSnapshot().id).toBe('second');
});
