import React from 'react';
import { render } from '@testing-library/react-native';
import { UniverseScene } from '../src/render/UniverseScene';
import { SKINS } from '../src/skins/localSkins';

describe('bounded universe feedback', () => {
  it.each([27, 52, 1000])('visually represents the latest drop at total %i while recycling nodes', (drops) => {
    const screen = render(<UniverseScene drops={drops} skin={SKINS.cosmic} zoom={1} />);
    expect(screen.getByTestId(`marble-drop-${drops}`)).toBeTruthy();
    expect(screen.getAllByTestId('visible-marble')).toHaveLength(26);
  });
});
