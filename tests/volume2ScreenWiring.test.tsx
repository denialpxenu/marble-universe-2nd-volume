import React from 'react';
import { act, fireEvent, render } from '@testing-library/react-native';
import { defaultInventory } from '../src/skins/localSkins';

let mockSaveResolvers: Array<() => void> = [];
const mockSaveInventory = jest.fn<Promise<void>, [ReturnType<typeof defaultInventory>]>(() =>
  new Promise<void>(resolve => mockSaveResolvers.push(resolve)));
let mockResolveLoad: (value: ReturnType<typeof defaultInventory>) => void;
const mockLoadInventory = jest.fn(() => new Promise<ReturnType<typeof defaultInventory>>(resolve => { mockResolveLoad = resolve; }));

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
}));
jest.mock('../src/render/UniverseScene', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return { UniverseScene: ({ drops, zoom }: any) => React.createElement(Text, { testID: 'scene-state' }, `${drops}:${zoom}`) };
});
jest.mock('../src/storage/localInventory', () => ({
  loadInventory: () => mockLoadInventory(),
  saveInventory: (value: any) => mockSaveInventory(value),
}));

import GameScreen from '../app/index';

const touch = (touches: Array<{ pageX: number; pageY: number }>, x = touches[0]?.pageX ?? 0, y = touches[0]?.pageY ?? 0) => ({
  nativeEvent: { pageX: x, pageY: y, touches }, stopPropagation: jest.fn(),
});
const hydrate = async (value = defaultInventory()) => {
  await act(async () => { mockResolveLoad(value); await Promise.resolve(); });
};
const singleDrop = (surface: any) => {
  fireEvent(surface, 'responderGrant', touch([{ pageX: 10, pageY: 10 }]));
  fireEvent(surface, 'responderRelease', touch([], 10, 10));
};

describe('Volume II screen wiring', () => {
  beforeEach(() => { jest.clearAllMocks(); mockSaveResolvers = []; });

  it('gates gameplay until hydration so an early tap cannot be overwritten', async () => {
    const screen = render(<GameScreen />);
    const surface = screen.getByTestId('tap-to-drop-surface');
    expect(surface.props.onStartShouldSetResponder()).toBe(false);
    singleDrop(surface);
    expect(screen.getByTestId('scene-state').props.children).toBe('0:1');
    expect(mockSaveInventory).not.toHaveBeenCalled();
    await hydrate({ ...defaultInventory(), drops: 9, tokens: 1 });
    expect(surface.props.onStartShouldSetResponder()).toBe(true);
    expect(screen.getByTestId('scene-state').props.children).toBe('9:1');
  });

  it('invalidates a tap on second-finger start, establishes pinch immediately, and keeps controls usable', async () => {
    const screen = render(<GameScreen />);
    await hydrate();
    const surface = screen.getByTestId('tap-to-drop-surface');
    fireEvent(surface, 'responderGrant', touch([{ pageX: 0, pageY: 0 }]));
    fireEvent(surface, 'responderStart', touch([{ pageX: 0, pageY: 0 }, { pageX: 0, pageY: 100 }]));
    fireEvent(surface, 'responderMove', touch([{ pageX: 0, pageY: 0 }, { pageX: 0, pageY: 150 }]));
    fireEvent(surface, 'responderRelease', touch([], 0, 0));
    expect(screen.getByTestId('scene-state').props.children).toBe('0:0.6666666666666666');
    expect(mockSaveInventory).not.toHaveBeenCalled();

    fireEvent.press(screen.getByLabelText('Zoom in'));
    expect(screen.getByTestId('scene-state').props.children).not.toBe('0:0.6666666666666666');
    fireEvent.press(screen.getByLabelText('Open skin vault'));
    expect(screen.getByTestId('skin-shop')).toBeTruthy();
    expect(screen.getByText(/prototype offline/i)).toBeTruthy();
    expect(mockSaveInventory).not.toHaveBeenCalled();
  });

  it('applies rapid purchase then equip against current state and persists in order', async () => {
    const screen = render(<GameScreen />);
    await hydrate({ ...defaultInventory(), tokens: 8 });
    fireEvent.press(screen.getByLabelText('Open skin vault'));
    fireEvent.press(screen.getAllByText('UNLOCK')[0]);
    fireEvent.press(screen.getByText('EQUIP'));
    expect(screen.getByText('EQUIPPED')).toBeTruthy();
    await act(async () => { await Promise.resolve(); await Promise.resolve(); });
    expect(mockSaveInventory).toHaveBeenCalledTimes(1);
    expect(mockSaveInventory.mock.calls[0][0]).toMatchObject({ tokens: 0, owned: ['cosmic', 'nebula'], equipped: 'cosmic' });
    await act(async () => { mockSaveResolvers[0](); await Promise.resolve(); await Promise.resolve(); });
    expect(mockSaveInventory).toHaveBeenCalledTimes(2);
    expect(mockSaveInventory.mock.calls[1][0]).toMatchObject({ tokens: 0, owned: ['cosmic', 'nebula'], equipped: 'nebula' });
    mockSaveResolvers[1]();
  });
});
