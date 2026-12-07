import { fireEvent, render, screen } from '@testing-library/react-native';
import { Button } from '../src/design-system/Button';

test('disabled action cannot be submitted twice', async () => {
  const onPress = jest.fn();
  await render(<Button label="Guardando" disabled onPress={onPress} />);
  const button = screen.getByRole('button', { name: 'Guardando' });
  expect(button).toBeDisabled();
  await fireEvent.press(button);
  expect(onPress).not.toHaveBeenCalled();
});
test('profile symbols expose radio selection without relying on color', async () => {
  await render(
    <Button
      label="Sol · escolhido"
      icon="☀"
      role="radio"
      checked
      selected
      onPress={jest.fn()}
    />,
  );
  expect(screen.getByRole('radio', { checked: true })).toBeTruthy();
});
